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
      surface: 'neutral-trace',
      text: 'neutral-prominent',
      icon: 'neutral-prominent',
    });
    expect(contract.variants.content.rest).toEqual({
      surface: 'neutral-trace',
      text: 'neutral-prominent',
    });
  });

  it('declares Figma-aligned header state colors (hover from Figma; focus/active Cedar-only)', () => {
    const header = contract.variants.header;
    expect(header.hover).toEqual({
      surface: 'neutral', // Figma v9: accordion.label.surface-hover = #EAE7E4
      text: 'neutral-prominent',
      icon: 'neutral-prominent',
    });
    // No Figma v9 tokens for focus/active surfaces; keep existing Cedar semantic pending ruling.
    expect(header['focus-visible']).toEqual({
      surface: 'neutral-faint',
      text: 'neutral-prominent',
      icon: 'neutral-prominent',
    });
    expect(header.active).toEqual({
      surface: 'neutral-faint',
      text: 'neutral-prominent',
      icon: 'neutral-prominent',
    });
    expect(header.disabled).toBeUndefined();
  });
});
