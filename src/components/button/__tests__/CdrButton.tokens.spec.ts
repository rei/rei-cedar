import contract from '../CdrButton.tokens';

describe('CdrButton token contract', () => {
  it('captures the layout, typography, and elevation defaults', () => {
    expect(contract.defaults.radius).toEqual({ kind: 'token', name: 'cdr-radius-softer' });
    expect(contract.defaults.padding).toEqual({
      kind: 'token',
      name: 'cdr-space-inset-one-x-squish',
    });
    expect(contract.defaults['font-family']).toEqual({
      kind: 'token',
      name: 'cdr-font-family-sans',
    });
    expect(contract.defaults['font-style']).toEqual({ kind: 'literal', value: 'normal' });
    expect(contract.defaults['icon-only-radius']).toEqual({
      kind: 'token',
      name: 'cdr-radius-soft',
    });
    expect(contract.defaults['icon-only-padding']).toEqual({
      kind: 'token',
      name: 'cdr-space-inset-half-x',
    });
    expect(contract.defaults['icon-only-large-padding']).toEqual({
      kind: 'token',
      name: 'cdr-space-three-quarter-x',
    });
    expect(contract.defaults.elevation).toEqual({
      kind: 'literal',
      value: '0 0 0 0 transparent',
    });
  });

  it('is fully cut over: no legacy fallbacks and no legacy-only extras', () => {
    expect(contract.legacy).toBeUndefined();
    for (const variant of Object.values(contract.variants)) {
      for (const extraValue of Object.values(variant.extras ?? {})) {
        expect(extraValue).not.toBeNull();
      }
    }
  });

  it('declares the Action family, every color scope, and the default variant', () => {
    expect(contract.interaction).toBe('action');
    expect(contract.recipe).toBe('pressable');
    expect(contract.defaultVariant).toBe('primary');
    expect(Object.keys(contract.variants)).toEqual([
      'primary',
      'secondary',
      'dark',
      'sale',
      'link',
      'icon-only',
      'with-background',
    ]);
  });

  it('cuts the exposed CSS API to root names only', () => {
    // rootHooks makes every variant pass its value to the root override hook
    // (--cdr-button-surface), so the public surface is one name per role per
    // state and variant-scoped names are retired. Extras and map props stay
    // internal. See the v19 release note for the consumer migration.
    expect(contract.rootHooks).toBe(true);

    // The public surface is exactly the role × state matrix: 4 roles × the
    // 5 states the variants collectively style, all under the component root.
    const roles = ['surface', 'text', 'border', 'icon'];
    const states = ['', '-hover', '-focus', '-active', '-disabled'];
    const exposed = new Set(
      Object.values(contract.variants).flatMap((variant) =>
        (['rest', 'hover', 'focus-visible', 'active', 'disabled'] as const)
          .filter((state) => variant[state])
          .flatMap((state) =>
            Object.keys(variant[state]!).map(
              (role) =>
                `--cdr-button-${role}${state === 'rest' ? '' : `-${state === 'focus-visible' ? 'focus' : state}`}`,
            ),
          ),
      ),
    );
    expect([...exposed].sort()).toEqual(
      roles.flatMap((role) => states.map((state) => `--cdr-button-${role}${state}`)).sort(),
    );
  });

  it('exposes the active inset as a value-carrying extra on every bordered scope', () => {
    const inset = (variant: string) => contract.variants[variant].extras?.['active-inset'];

    expect(inset('primary')).toEqual({
      kind: 'token',
      name: 'cdr-action-surface-brand-faint',
    });
    expect(inset('secondary')).toEqual({
      kind: 'token',
      name: 'cdr-action-surface-neutral-subtle',
    });
    expect(inset('dark')).toEqual({
      kind: 'token',
      name: 'cdr-action-surface-neutral',
    });
    expect(inset('sale')).toEqual({
      kind: 'token',
      name: 'cdr-action-surface-neutral-trace',
    });
    expect(inset('with-background')).toEqual({
      kind: 'literal',
      value: 'var(--cdr-border-neutral-trace)',
    });
    expect(inset('link')).toBeUndefined();
    expect(inset('icon-only')).toBeUndefined();

    // The link scope's transparent background is a value-carrying extra too.
    expect(contract.variants.link.extras?.surface).toEqual({
      kind: 'literal',
      value: 'transparent',
    });
  });

  it('maps the filled variants to approved roles and states', () => {
    const { primary, secondary, dark, sale } = contract.variants;

    expect(primary.identity).toBe('brand');
    expect(primary.rest).toEqual({
      surface: 'brand',
      text: 'neutral-faint',
      border: 'brand',
      icon: 'neutral-faint',
    });
    expect(primary.hover).toEqual({
      surface: 'brand-faint',
      text: 'brand',
      border: 'brand',
      // Palette gap: no action-icon-brand; the icon reuses the brand text token.
      icon: { fullPath: 'action-text-brand' },
    });
    expect(primary.active).toEqual(primary.rest);
    expect(primary.disabled).toEqual({
      surface: 'neutral-prominent',
      text: 'neutral-trace',
      border: 'neutral-faint',
      icon: 'neutral-trace',
    });

    expect(secondary.rest).toEqual({
      surface: 'neutral-faint',
      text: 'neutral-bold',
      border: 'neutral',
      icon: 'neutral',
    });
    expect(secondary.active).toEqual({
      // Source-authored cross-role reference from the Figma variable.
      surface: { fullPath: 'action-icon-neutral' },
      text: 'neutral-faint',
      border: 'neutral',
      icon: 'neutral-faint',
    });
    expect(secondary.disabled).toEqual({
      surface: 'neutral-trace',
      text: 'neutral-subtle',
      border: 'neutral-faint',
      icon: 'neutral-subtle',
    });

    expect(dark.rest).toEqual({
      surface: 'neutral-intense',
      text: 'neutral-faint',
      border: 'neutral-bold',
      icon: 'neutral-faint',
    });
    expect(dark.hover.surface).toBe('neutral');
    expect(dark.active).toEqual(dark.rest);
    expect(dark.disabled).toEqual(primary.disabled);

    expect(sale.rest).toEqual({
      surface: 'sale',
      text: 'neutral-trace',
      border: 'sale',
      icon: 'neutral-trace',
    });
    expect(sale.hover).toEqual({
      surface: 'sale-faint',
      text: 'sale',
      border: 'sale',
      icon: 'sale',
    });
    expect(sale.active).toEqual(sale.rest);
    expect(sale.disabled).toEqual(primary.disabled);
  });

  it('maps the special-case scopes to trigger and neutral tokens', () => {
    const { link, 'icon-only': iconOnly, 'with-background': withBackground } = contract.variants;

    expect(link.identity).toBe('trigger');
    expect(link.rest.text).toBe('trigger');
    expect(link.rest.icon).toEqual({ fullPath: 'action-text-trigger' });
    expect(link['focus-visible']?.text).toBe('trigger-bold');
    expect(link.active?.text).toBe('trigger-bold');
    expect(link.disabled).toEqual({ text: 'neutral-subtle', icon: 'neutral-subtle' });

    expect(iconOnly.rest.icon).toBe('neutral');
    expect(iconOnly['focus-visible']).toEqual({ icon: 'neutral', border: 'neutral' });
    expect(iconOnly.disabled?.icon).toBe('neutral-subtle');

    expect(withBackground.rest).toEqual({
      surface: 'neutral-faint',
      border: 'neutral',
      icon: 'neutral',
    });
    expect(withBackground.hover).toEqual({
      surface: 'neutral-subtle',
      border: 'neutral-bold',
      icon: 'neutral',
    });
    expect(withBackground['focus-visible']).toEqual(withBackground.hover);
    expect(withBackground.active?.text).toBe('neutral-trace');
    expect(withBackground.active?.border).toBe('neutral');
    expect(withBackground.disabled).toEqual({
      surface: 'neutral-faint',
      border: 'neutral-faint',
      icon: 'neutral-subtle',
    });
  });
});
