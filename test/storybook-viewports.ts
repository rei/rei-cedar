/**
 * Device viewports required by the cedar-ops browser-evidence rule: rendered
 * work is verified at 375/768/1280/1920.
 *
 * These are device widths, not Cedar breakpoints. Cedar's token breakpoints
 * are xs/sm/md/lg = 0/768/992/1232; only 768 coincides (sm). The rule samples
 * a phone, a small tablet, a laptop, and a large desktop on purpose — do not
 * "fix" this list to the token scale, and do not redefine it per suite.
 */
export const storybookViewports = [
  { label: '375x812', width: 375, height: 812 },
  { label: '768x1024', width: 768, height: 1024 },
  { label: '1280x800', width: 1280, height: 800 },
  { label: '1920x1080', width: 1920, height: 1080 },
] as const;
