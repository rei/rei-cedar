/**
 * Shared naming + resolution for component token contracts.
 *
 * Public custom property shape:
 *   --cdr-{component}-{element}-{property}[-{state}]
 *
 * - {element} is omitted when the property targets the component root/primary
 *   target and there is no independent element to style.
 * - property uses Option A vocabulary: surface, text, border, icon.
 * - checked/selected modifier comes before interaction state:
 *   element-property-checked-hover.
 * - focus-visible maps to public `focus` unless a contract opts into a
 *   different public state name.
 *
 * Semantic token grammar remains separate:
 *   --cdr-[<interaction>-]<role>-<identity>[-<expression>]
 */

import type {
  ColorRole,
  ColorSlotValue,
  HookStateModifier,
  InteractionState,
  VariantContract,
} from './types';

/** Component property name for each role in generated SCSS maps (internal keys). */
export const PROP_NAME: Record<ColorRole, string> = {
  surface: 'background',
  text: 'text',
  border: 'border',
  icon: 'fill',
};

/** Public property segment for each role. */
export const PUBLIC_PROP_NAME: Record<ColorRole, string> = {
  surface: 'surface',
  text: 'text',
  border: 'border',
  icon: 'icon',
};

/** Component property name for a given role + state (rest = bare name). */
export function propKey(role: ColorRole, state: InteractionState): string {
  const name = PROP_NAME[role];
  return state === 'rest' ? name : `${name}-${state}`;
}

/**
 * Build a semantic custom property name, honoring the omittable interaction
 * segment (absent interaction = Universal, e.g. --cdr-text-neutral).
 */
export function semanticVar(
  interaction: string | undefined,
  role: ColorRole,
  suffix: string,
): string {
  return interaction ? `--cdr-${interaction}-${role}-${suffix}` : `--cdr-${role}-${suffix}`;
}

/** Resolve a fullPath suffix after the semantic foundation segment. */
export function fullPathVar(fullPath: string): string {
  return `--cdr-${fullPath}`;
}

/** Resolve any slot value (plain suffix or fullPath) to its var name. */
export function slotVar(
  interaction: string | undefined,
  role: ColorRole,
  value: ColorSlotValue,
): string {
  return typeof value === 'object' && 'fullPath' in value
    ? fullPathVar(value.fullPath)
    : semanticVar(interaction, role, value);
}

const STATES: InteractionState[] = ['rest', 'hover', 'focus-visible', 'active', 'disabled'];

const ROLES: ColorRole[] = ['surface', 'text', 'border', 'icon'];

/**
 * Every role × state pair the variant explicitly defines, in canonical order.
 * Only explicit entries are emitted — a stateless component (rest only)
 * produces rest entries alone, never phantom hover/focus/active/disabled.
 */
export function* explicitSlots(
  variant: VariantContract,
): Generator<{ state: InteractionState; role: ColorRole; value: ColorSlotValue }> {
  for (const state of STATES) {
    const slotMap = variant[state];
    if (!slotMap) continue;
    for (const role of ROLES) {
      const value = slotMap[role];
      if (value !== undefined) yield { state, role, value };
    }
  }
}

/** Slug for generated SCSS map names: 'cdr-button' → 'button'. */
export function mapSlug(component: string): string {
  return component.replace(/^cdr-/, '');
}

export function hookComponent(component: string): string {
  return component.replace(/^cdr-/, '');
}

/**
 * Resolve the public element for a scope. The contract's default variant may
 * omit the element segment; non-default scopes map to their declared element
 * name, or the scope name when no explicit element is declared.
 */
export function hookElement(
  scopeName: string,
  variant: VariantContract,
  defaultVariant: string | undefined,
): string | undefined {
  if (variant.element !== undefined) return variant.element || undefined;
  return defaultVariant !== undefined && scopeName === defaultVariant ? undefined : scopeName;
}

export function hookStateModifier(variant: VariantContract): HookStateModifier | undefined {
  return variant.stateModifier;
}

export function publicStateName(state: InteractionState): string | undefined {
  if (state === 'rest') return undefined;
  if (state === 'focus-visible') return 'focus';
  return state;
}

/**
 * Public custom property for one color/extra entry:
 *   --cdr-{component}-{element}-{property}[-{modifier}][-{state}]
 */
export function hookVar(
  component: string,
  element: string | undefined,
  property: string,
  state: InteractionState,
  hookPrefix?: string,
  stateModifier?: HookStateModifier,
): string {
  const parts = hookPrefix ? [hookPrefix] : [`--cdr-${hookComponent(component)}`];
  if (element) parts.push(element);
  parts.push(property);
  if (stateModifier) parts.push(stateModifier);
  const publicState = publicStateName(state);
  if (publicState) parts.push(publicState);
  return parts.join('-');
}

/** Public property name for role-based entries. */
export function hookProperty(role: ColorRole): string {
  return PUBLIC_PROP_NAME[role];
}
