import contract from '../CdrAccordion.tokens';

describe('CdrAccordion token contract', () => {
  it('captures the existing spacing and transition defaults', () => {
    expect(contract.defaults['button-padding']).toEqual({
      kind: 'token',
      name: 'cdr-space-inset-one-x',
    });
    expect(contract.defaults['content-padding-top']).toEqual({
      kind: 'token',
      name: 'cdr-space-half-x',
    });
    expect(contract.defaults['content-opacity']).toEqual({ kind: 'literal', value: '0' });
  });

  it('separates frame, header, and content color scopes', () => {
    expect(Object.keys(contract.variants)).toEqual(['frame', 'header', 'content']);
    expect(contract.variants.header.rest).toEqual({
      text: 'neutral-prominent',
      icon: 'neutral-prominent',
    });
    expect(contract.variants.content.rest).toEqual({ text: 'neutral-prominent' });
  });

  it('keeps label and content rest surfaces transparent so border-aligned widths never show', () => {
    const transparent = { kind: 'literal', value: 'transparent' };
    expect(contract.variants.header.extras?.surface).toEqual(transparent);
    expect(contract.variants.content.extras?.surface).toEqual(transparent);
  });

  it('declares Figma-aligned header state colors (hover/focus/active use surface-active per design)', () => {
    const header = contract.variants.header;
    const activeSurface = {
      surface: 'neutral-subtle', // Figma v9: accordion.label.surface-hover (renamed surface-active) = neutral-subtle
      text: 'neutral-prominent',
      icon: 'neutral-prominent',
    };
    expect(header.hover).toEqual(activeSurface);
    expect(header['focus-visible']).toEqual(activeSurface);
    expect(header.active).toEqual(activeSurface);
    expect(header.disabled).toBeUndefined();
  });
});
