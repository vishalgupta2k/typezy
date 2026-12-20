import { describe, it, expect } from 'vitest';
import * as root from '../src/index.js';
import * as is from '../src/is/index.js';
import * as assert from '../src/assert/index.js';
import * as validate from '../src/validate/index.js';
import * as utils from '../src/utils/index.js';

// The package ships a single bundle, so everything public must be reachable
// from the root entry point. This catches functions added to a submodule
// barrel but forgotten in src/index.ts.
describe('root entry point', () => {
  const barrels = { is, assert, validate, utils };

  for (const [name, barrel] of Object.entries(barrels)) {
    it(`re-exports everything from src/${name}`, () => {
      const missing = Object.keys(barrel).filter((key) => !(key in root));
      expect(missing).toEqual([]);
    });
  }

  it('exposes the sanitization utilities documented in the README', () => {
    expect(root.escapeHtml('<b>')).toBe('&lt;b&gt;');
    expect(root.slugify('Hello World')).toBe('hello-world');
    expect(root.truncate('Hello World', 8)).toBe('Hello...');
  });
});
