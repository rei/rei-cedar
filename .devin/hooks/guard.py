#!/usr/bin/env python3
"""Devin CLI PreToolUse guard for the Cedar backlog lifecycle (see AGENTS.md
"Lifecycle & Hard Gates").

Wired from `.devin/hooks.v1.json`. Devin pipes the event as JSON on stdin:
    {"hook_event_name": "PreToolUse", "tool_name": "...", "tool_input": {...}, ...}
Exit 2 blocks the tool call; exit 0 allows it. Malformed input fails open
(exit 0) with a warning on stderr, so a broken payload never wedges a session.

Blocks:
  1. file writes under backlog/archived/ (only scripts/close-candidate.py and
     scripts/archive-worklog.py write it),
     whether through a file tool or a shell command (redirect, sed -i, mv, cp, rm,
     tee, git mv, git rm)
  2. file writes to backlog/**/*.md that set gate fields (status: done,
     review-verdict: APPROVE, merge-commit, merge-evidence, signoff-by, signoff-date)
  3. shell commands that skip or weaken git gates: --no-verify, `git commit -n`,
     forced pushes, pushes to main/master, and moving core.hooksPath off .githooks

Python 3.9 stdlib only. This file is synced verbatim into Cedar repos by
scripts/sync-skills.sh, so it must not assume which repo it is running in.
"""

import json
import os
import re
import shlex
import subprocess
import sys

ARCHIVED_REASON = (
    "archived/ is the system of record; only scripts/close-candidate.py and "
    "scripts/archive-worklog.py write it "
    "(see AGENTS.md 'Lifecycle & Hard Gates')."
)
GATE_REASON = (
    "gate fields (status: done, review-verdict: APPROVE, merge-commit, merge-evidence, "
    "signoff-by, signoff-date) are written only by scripts/close-candidate.py / "
    "scripts/record-*.py (see AGENTS.md 'Lifecycle & Hard Gates')."
)
NO_VERIFY_REASON = (
    "skipping git hooks (--no-verify / commit -n) is blocked; fix the failure the "
    ".githooks gate reports instead."
)
FORCE_PUSH_REASON = (
    "force-pushing is blocked; push new commits to the same feature branch/PR instead."
)
MAIN_PUSH_REASON = (
    "pushing to main/master is blocked; push a feature branch and open a PR "
    "(closure is merge-driven via the engineer's merge)."
)
HOOKS_PATH_REASON = (
    "core.hooksPath must stay .githooks (git config core.hooksPath .githooks); "
    "do not unset or redirect the commit gate."
)

FILE_TOOLS = {"edit", "write", "apply_patch", "notebook_edit", "multi_edit", "multiedit"}
SHELL_TOOLS = {"exec"}
PROTECTED_BRANCHES = {"main", "master"}
# Scripts that own archived/ writes (the candidate archive and the worklog archive).
SANCTIONED_SCRIPTS = ("close-candidate.py", "archive-worklog.py")

# Gate-field patterns, matched per line against the NEW content only.
_EMPTY_VALUES = {"", '""', "''", "null", "~"}
_STATUS_DONE = re.compile(r"""^\s*status\s*:\s*["']?done["']?\s*(#.*)?$""", re.IGNORECASE)
_VERDICT_APPROVE = re.compile(r"""^\s*review-verdict\s*:\s*["']?APPROVE["']?\s*(#.*)?$""")
_VALUED_GATE = re.compile(
    r"^\s*(merge-commit|merge-evidence|signoff-by|signoff-date)\s*:(.*)$"
)
_ARCHIVED_TOKEN = re.compile(r"(^|/)backlog/archived(/|$)")


# --------------------------------------------------------------------------- helpers

def _norm_path(raw):
    """Return a forward-slash, normalized path; relative to the project if possible."""
    path = str(raw).replace("\\", "/").strip()
    if not path:
        return ""
    path = os.path.normpath(path).replace("\\", "/")
    project = os.environ.get("DEVIN_PROJECT_DIR", "")
    if project and os.path.isabs(path):
        project = os.path.normpath(project).replace("\\", "/")
        if path == project or path.startswith(project.rstrip("/") + "/"):
            path = path[len(project):].lstrip("/") or "."
    while path.startswith("./"):
        path = path[2:]
    return path


def is_archived_path(path):
    path = _norm_path(path)
    return path.startswith("backlog/archived/") or "/backlog/archived/" in path


def _token_is_archived(token):
    return bool(_ARCHIVED_TOKEN.search(_norm_path(token)))


def is_backlog_markdown(path):
    path = _norm_path(path)
    in_backlog = path.startswith("backlog/") or "/backlog/" in path
    return in_backlog and path.lower().endswith(".md")


def sets_gate_field(text):
    if not isinstance(text, str):
        return False
    for line in text.splitlines():
        if _STATUS_DONE.match(line) or _VERDICT_APPROVE.match(line):
            return True
        match = _VALUED_GATE.match(line)
        if match:
            value = match.group(2).split(" #", 1)[0].strip()
            if value not in _EMPTY_VALUES:
                return True
    return False


# ---------------------------------------------------------------- file-write tools

_PATCH_FILE = re.compile(r"^\*\*\* (?:Add|Update|Delete) File:\s*(.+?)\s*$")
_PATCH_MOVE = re.compile(r"^\*\*\* Move to:\s*(.+?)\s*$")
_DIFF_FILE = re.compile(r"^\+\+\+ (?:b/)?(.+?)\s*$")


def _patch_sections(patch):
    """Yield (path, added_text) pairs from an apply_patch / unified-diff body."""
    current = None
    added = []
    for line in patch.splitlines():
        match = _PATCH_FILE.match(line) or _PATCH_MOVE.match(line) or _DIFF_FILE.match(line)
        if match:
            if current is not None:
                yield current, "\n".join(added)
            current, added = match.group(1), []
            continue
        if line.startswith("--- "):
            continue
        if line.startswith("+") and not line.startswith("+++"):
            added.append(line[1:])
    if current is not None:
        yield current, "\n".join(added)


def _first(mapping, *keys):
    for key in keys:
        value = mapping.get(key)
        if isinstance(value, str) and value:
            return value
    return ""


def check_file_tool(tool_input):
    targets = []  # (path, new_text)
    path = _first(tool_input, "file_path", "path", "notebook_path", "filePath", "target_file")
    texts = [
        tool_input.get(key)
        for key in ("new_string", "content", "new_source", "new_str", "text", "contents")
        if isinstance(tool_input.get(key), str)
    ]
    edits = tool_input.get("edits")
    if isinstance(edits, list):
        texts.extend(e.get("new_string", "") for e in edits if isinstance(e, dict))
    if path:
        targets.append((path, "\n".join(t for t in texts if t)))

    patch = _first(tool_input, "patch", "input", "diff")
    if patch:
        targets.extend(_patch_sections(patch))

    for target, new_text in targets:
        if is_archived_path(target):
            return ARCHIVED_REASON
        if is_backlog_markdown(target) and sets_gate_field(new_text):
            return GATE_REASON
    return None


# --------------------------------------------------------------------- shell tools

_SEPARATOR = re.compile(r"^[;&|()]+$")
_REDIRECT = re.compile(r"^\d*[<>]+[&|]?$|^&>>?$")
_WRITE_REDIRECT = re.compile(r">")
# git global options that consume the next token
_GIT_GLOBAL_WITH_VALUE = {"-C", "-c", "--git-dir", "--work-tree", "--namespace", "--exec-path"}
_COMMIT_SHORT_WITH_VALUE = set("mFcCt")
_PUSH_SHORT_WITH_VALUE = set("o")
_PUSH_LONG_WITH_VALUE = {"--push-option", "--repo", "--receive-pack", "--exec"}
_WRAPPERS = {"sudo", "env", "command", "nohup", "time", "xargs", "builtin", "exec"}
_ENV_ASSIGN = re.compile(r"^[A-Za-z_][A-Za-z0-9_]*=")


def _tokenize(command):
    command = command.replace("\r", "").replace("\n", " ; ")
    lexer = shlex.shlex(command, posix=True, punctuation_chars=True)
    lexer.whitespace_split = True
    lexer.commenters = ""
    return list(lexer)


def _segments(tokens):
    segment = []
    skip_next = False
    for token in tokens:
        if skip_next:
            skip_next = False
            continue
        if _REDIRECT.match(token):
            skip_next = True
        elif _SEPARATOR.match(token):
            if segment:
                yield segment
            segment = []
        else:
            segment.append(token)
    if segment:
        yield segment


def _is_git(token):
    return token == "git" or token.endswith("/git")


def _hooks_path_ok(value):
    return value.strip().rstrip("/") in {".githooks", "./.githooks"}


def _check_git_globals(globals_):
    """`git -c core.hooksPath=/dev/null commit` style overrides."""
    for i, token in enumerate(globals_):
        value = None
        if token == "-c" and i + 1 < len(globals_):
            value = globals_[i + 1]
        elif token.startswith("-c") and len(token) > 2:
            value = token[2:]
        if value and "=" in value:
            key, val = value.split("=", 1)
            if key.strip().lower() == "core.hookspath" and not _hooks_path_ok(val):
                return HOOKS_PATH_REASON
    return None


def _current_branch(workdir):
    try:
        out = subprocess.run(  # fixed argv, no shell
            ["git", "symbolic-ref", "--short", "-q", "HEAD"],
            cwd=workdir or None,
            capture_output=True,
            text=True,
            timeout=3,
            check=False,
        )
    except (OSError, subprocess.SubprocessError, ValueError):
        return None
    return out.stdout.strip() if out.returncode == 0 else None


def _check_commit(args):
    for arg in args:
        if arg == "--":
            break
        if arg == "--no-verify":
            return NO_VERIFY_REASON
        if arg.startswith("--"):
            continue
        if arg.startswith("-") and len(arg) > 1:
            for ch in arg[1:]:
                if ch == "n":
                    return NO_VERIFY_REASON
                if ch in _COMMIT_SHORT_WITH_VALUE:
                    break  # rest of the cluster (or the next token) is the value
    return None


def _refspec_targets_protected(refspec):
    spec = refspec.lstrip("+")
    dst = spec.split(":", 1)[1] if ":" in spec else spec
    if dst.startswith("refs/heads/"):
        dst = dst[len("refs/heads/"):]
    return dst in PROTECTED_BRANCHES


def _check_push(args, workdir):
    positionals = []
    skip = False
    after_dashdash = False
    for arg in args:
        if skip:
            skip = False
            continue
        if after_dashdash or not arg.startswith("-") or arg == "-":
            positionals.append(arg)
            continue
        if arg == "--":
            after_dashdash = True
            continue
        if arg.startswith("--"):
            name = arg.split("=", 1)[0]
            if name in {"--force", "--force-with-lease", "--force-if-includes", "--mirror"}:
                return FORCE_PUSH_REASON
            if name == "--no-verify":
                return NO_VERIFY_REASON
            if name in {"--all", "--branches"}:
                return MAIN_PUSH_REASON
            if name in _PUSH_LONG_WITH_VALUE and "=" not in arg:
                skip = True
            continue
        for idx, ch in enumerate(arg[1:]):
            if ch == "f":
                return FORCE_PUSH_REASON
            if ch in _PUSH_SHORT_WITH_VALUE:
                if idx == len(arg) - 2:
                    skip = True
                break
    refspecs = positionals[1:]
    for refspec in refspecs:
        if refspec.startswith("+"):
            return FORCE_PUSH_REASON
        if _refspec_targets_protected(refspec):
            return MAIN_PUSH_REASON
    implicit = not refspecs or all(r == "HEAD" for r in refspecs)
    if implicit and _current_branch(workdir) in PROTECTED_BRANCHES:
        return MAIN_PUSH_REASON
    return None


def _check_config(args):
    values = [a for a in args if not a.startswith("-")]
    flags = [a for a in args if a.startswith("-")]
    unsetting = any(f in {"--unset", "--unset-all"} for f in flags)
    if values and values[0] in {"unset", "set"}:  # git >= 2.46 subcommand syntax
        unsetting = unsetting or values[0] == "unset"
        values = values[1:]
    if not values:
        return None
    key = values[0].lower()
    if "--remove-section" in flags and key == "core":
        return HOOKS_PATH_REASON
    if key != "core.hookspath":
        return None
    if unsetting:
        return HOOKS_PATH_REASON
    readonly = {"--get", "--get-all", "--get-regexp", "--list", "-l", "--show-origin"}
    if any(f.split("=", 1)[0] in readonly for f in flags) or len(values) < 2:
        return None
    return None if _hooks_path_ok(values[1]) else HOOKS_PATH_REASON


def _check_git_segment(segment, workdir):
    for start, token in enumerate(segment):
        if not _is_git(token):
            continue
        rest = segment[start + 1:]
        globals_ = []
        i = 0
        while i < len(rest) and rest[i].startswith("-"):
            globals_.append(rest[i])
            if rest[i] in _GIT_GLOBAL_WITH_VALUE and i + 1 < len(rest):
                globals_.append(rest[i + 1])
                i += 1
            i += 1
        reason = _check_git_globals(globals_)
        if reason:
            return reason
        if i >= len(rest):
            continue
        sub, args = rest[i], rest[i + 1:]
        if sub == "commit":
            reason = _check_commit(args)
        elif sub == "push":
            reason = _check_push(args, workdir)
        elif sub == "config":
            reason = _check_config(args)
        elif sub in {"mv", "rm"}:
            reason = ARCHIVED_REASON if any(_token_is_archived(a) for a in args) else None
        else:
            reason = None
        if reason:
            return reason
    return None


def _command_name(segment):
    """Return (basename, args) for a segment, skipping env assignments and wrappers."""
    i = 0
    while i < len(segment) and (_ENV_ASSIGN.match(segment[i]) or segment[i] in _WRAPPERS):
        i += 1
    if i >= len(segment):
        return "", []
    return os.path.basename(segment[i]), segment[i + 1:]


def _check_archived_shell_write(tokens, segments):
    # Redirects (>, >>, >|, &>, 2>) whose target is under backlog/archived/.
    for i, token in enumerate(tokens[:-1]):
        if _REDIRECT.match(token) and _WRITE_REDIRECT.search(token):
            if _token_is_archived(tokens[i + 1]):
                return ARCHIVED_REASON
    for segment in segments:
        name, args = _command_name(segment)
        operands = [a for a in args if not a.startswith("-")]
        if name in {"mv", "rm", "tee", "rmdir", "touch", "truncate", "ln", "install", "rsync"}:
            if any(_token_is_archived(a) for a in operands):
                return ARCHIVED_REASON
        elif name == "cp":
            dest = None
            for j, arg in enumerate(args):
                if arg in {"-t", "--target-directory"} and j + 1 < len(args):
                    dest = args[j + 1]
                elif arg.startswith("--target-directory="):
                    dest = arg.split("=", 1)[1]
            if dest is None and operands:
                dest = operands[-1]
            if dest and _token_is_archived(dest):
                return ARCHIVED_REASON
        elif name in {"sed", "gsed", "perl"}:
            in_place = any(
                a == "--in-place" or a.startswith("--in-place=")
                or (a.startswith("-") and not a.startswith("--") and "i" in a)
                for a in args
            )
            if in_place and any(_token_is_archived(a) for a in operands):
                return ARCHIVED_REASON
    return None


def check_command(command, workdir=None, depth=0):
    if not isinstance(command, str) or not command.strip() or depth > 3:
        return None
    try:
        tokens = _tokenize(command)
    except ValueError:
        tokens = command.split()
    if "--no-verify" in tokens:
        return NO_VERIFY_REASON
    segments = list(_segments(tokens))
    # The sanctioned scripts own archived/ writes (including closure's own git mv).
    sanctioned = any(t.endswith(SANCTIONED_SCRIPTS) for t in tokens)
    if not sanctioned:
        reason = _check_archived_shell_write(tokens, segments)
        if reason:
            return reason
    for segment in segments:
        reason = _check_git_segment(segment, workdir)
        if reason == ARCHIVED_REASON and sanctioned:
            reason = None
        if reason:
            return reason
        # Nested shells: bash -c "git push --force", eval '...', etc.
        for token in segment:
            if " " in token and any(k in token for k in ("git", "--no-verify", "archived")):
                reason = check_command(token, workdir, depth + 1)
                if reason:
                    return reason
    return None


# ---------------------------------------------------------------------------- main

def evaluate(payload):
    if not isinstance(payload, dict):
        raise ValueError("payload is not a JSON object")
    tool = str(payload.get("tool_name") or "")
    tool_input = payload.get("tool_input") or {}
    if not isinstance(tool_input, dict):
        raise ValueError("tool_input is not a JSON object")
    lowered = tool.lower()
    if lowered in SHELL_TOOLS:
        return check_command(tool_input.get("command"), tool_input.get("workdir"))
    if lowered in FILE_TOOLS:
        return check_file_tool(tool_input)
    return None


def main():
    raw = sys.stdin.read()
    try:
        payload = json.loads(raw)
        reason = evaluate(payload)
    except Exception as exc:  # fail open: never wedge the session on a bad payload
        sys.stderr.write("cedar guard hook: ignoring malformed payload (%s)\n" % exc)
        return 0
    if reason:
        sys.stderr.write("Blocked by .devin/hooks/guard.py: %s\n" % reason)
        sys.stdout.write(json.dumps({"decision": "block", "reason": reason}) + "\n")
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
