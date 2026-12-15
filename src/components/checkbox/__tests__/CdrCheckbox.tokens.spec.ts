import contract from '../CdrCheckbox.tokens';

describe('CdrCheckbox token contract', () => {
  it('uses the Control interaction family', () => {
    expect(contract.interaction).toBe('control');
  });

  it('documents the unchecked rest inherited from CdrLabelWrapper', () => {
    expect(contract.variants.default.rest).toEqual({
      surface: 'natural-faint',
      border: 'neutral',
    });
  });

  it('maps the checked rest to bold Control tokens with a faint icon', () => {
    expect(contract.variants.checked.rest).toEqual({
      surface: 'neutral-bold',
      border: 'neutral',
      icon: 'neutral-faint',
    });
  });

  it('gives checked a dedicated disabled treatment', () => {
    expect(contract.variants.checked.disabled).toEqual({
      surface: 'neutral-prominent',
      border: 'neutral-faint',
      icon: 'neutral',
    });
  });

  it('maps the hover outline to neutral-intense (nearest approved, visibly darker)', () => {
    expect(contract.variants.default.hover?.border).toBe('neutral-intense');
  });

  it('maps the active check to the bold icon token', () => {
    expect(contract.variants.checked.active?.icon).toBe('neutral-bold');
  });

  it('captures the checkbox-owned figure and icon layout values', () => {
    expect(contract.defaults['figure-radius']).toEqual({
      kind: 'token',
      name: 'cdr-radius-softer',
    });
    expect(contract.defaults['svg-top']).toEqual({ kind: 'literal', value: '0rem' });
    expect(contract.defaults['indeterminate-width']).toEqual({ kind: 'literal', value: '8px' });
  });
});
