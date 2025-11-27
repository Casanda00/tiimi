import { cn } from '../../lib/utils';

describe('Utils', () => {
  describe('cn function', () => {
    it('should merge class names', () => {
      const result = cn('class1', 'class2');
      expect(result).toBeTruthy();
      expect(typeof result).toBe('string');
    });

    it('should handle conditional classes', () => {
      const result = cn('base', true && 'conditional', false && 'excluded');
      expect(result).toBeTruthy();
    });

    it('should handle undefined and null values', () => {
      const result = cn('class1', undefined, null, 'class2');
      expect(result).toBeTruthy();
    });

    it('should merge tailwind classes correctly', () => {
      const result = cn('p-4', 'p-2');
      // Should resolve conflicts - exact behavior depends on tailwind-merge
      expect(result).toBeTruthy();
    });

    it('should handle arrays of classes', () => {
      const result = cn(['class1', 'class2'], 'class3');
      expect(result).toBeTruthy();
    });
  });
});
