const calculator = require('../src/calculator');

describe('calculator', () => {
  describe('add', () => {
    it('adds two numbers', () => {
      expect(calculator.add(2, 3)).toBe(5);
      expect(calculator.add(-2, 2)).toEqual(0);
    });
  });

  describe('multiply', () => {
    it('multiplies two numbers', () => {
      expect(calculator.multiply(2, 3)).toBe(6);
    });

    it('handles zero and negative numbers', () => {
      expect(calculator.multiply(5, 0)).toBe(0);
      expect(calculator.multiply(-2, 3)).toBe(-6);
    });
  });

  describe('divide', () => {
    it('divides two numbers', () => {
      expect(calculator.divide(9, 3)).toBe(3);
      expect(calculator.divide(1, 3)).toBeCloseTo(0.333, 3);
    });

    it('throws when the divisor is zero', () => {
      expect(() => calculator.divide(1, 0)).toThrowError('Cannot divide by zero');
    });
  });
});
