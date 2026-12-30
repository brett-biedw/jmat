import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { Matrix } from '../src/matrix/matrix.js';

/** Check dimensions and every element of a matrix against a 2D array. */
function assertMatrix(actual, expected) {
  assert.equal(actual.rows, expected.length, 'row count');
  assert.equal(actual.cols, expected[0].length, 'column count');
  for (let i = 0; i < actual.rows; i++) {
    for (let j = 0; j < actual.cols; j++) {
      assert.equal(actual.at(i, j), expected[i][j], `element [${i}, ${j}]`);
    }
  }
}

describe('constructor', () => {
  test('from a 2D array', () => {
    assertMatrix(new Matrix([[1, 2, 3], [4, 5, 6]]), [[1, 2, 3], [4, 5, 6]]);
  });

  test('from a 1D array creates a column vector', () => {
    assertMatrix(new Matrix([1, 2, 3]), [[1], [2], [3]]);
  });

  test('from dimensions, zero-filled by default', () => {
    assertMatrix(new Matrix(2, 3), [[0, 0, 0], [0, 0, 0]]);
  });

  test('from dimensions with a fill value', () => {
    assertMatrix(new Matrix(2, 2, 7), [[7, 7], [7, 7]]);
  });

  test('rejects a row count without a column count', () => {
    assert.throws(() => new Matrix(3), TypeError);
  });

  test('rejects unsupported argument types', () => {
    assert.throws(() => new Matrix('x'), TypeError);
    assert.throws(() => new Matrix(2, 2, 'x'), TypeError);
  });

  for (const [rows, cols] of [[0, 2], [2, 0], [0, 0], [-1, 2], [2, -1]]) {
    test(`rejects dimensions [${rows}, ${cols}]`, () => {
      assert.throws(() => new Matrix(rows, cols), RangeError);
    });
  }

  for (const ragged of [[[1, 2], [3]], [[1], [2, 3]], [[1, 2], [3, 4], [5]]]) {
    test(`rejects ragged array ${JSON.stringify(ragged)}`, () => {
      assert.throws(() => new Matrix(ragged), RangeError);
    });
  }

  for (const empty of [[], [[]], [[], []]]) {
    test(`rejects empty array ${JSON.stringify(empty)}`, () => {
      assert.throws(() => new Matrix(empty), RangeError);
    });
  }

  test('copying a matrix is independent of the original', () => {
    const a = new Matrix([[1, 2], [3, 4]]);
    const b = new Matrix(a);
    b.set(0, 0, 99);
    assertMatrix(a, [[1, 2], [3, 4]]);
    assertMatrix(b, [[99, 2], [3, 4]]);
  });
});

describe('static constructors', () => {
  test('zeros', () => {
    assertMatrix(Matrix.zeros(2, 3), [[0, 0, 0], [0, 0, 0]]);
    assertMatrix(Matrix.zeros(2), [[0, 0], [0, 0]]);
  });

  test('ones', () => {
    assertMatrix(Matrix.ones(2, 3), [[1, 1, 1], [1, 1, 1]]);
    assertMatrix(Matrix.ones(2), [[1, 1], [1, 1]]);
  });

  test('identity, square', () => {
    assertMatrix(Matrix.identity(3), [[1, 0, 0], [0, 1, 0], [0, 0, 1]]);
    assertMatrix(Matrix.identity(2, 2), [[1, 0], [0, 1]]);
    assertMatrix(Matrix.identity(1), [[1]]);
  });

  test('identity, more columns than rows', () => {
    assertMatrix(Matrix.identity(2, 3), [[1, 0, 0], [0, 1, 0]]);
  });

  test('identity, more rows than columns', () => {
    assertMatrix(Matrix.identity(3, 2), [[1, 0], [0, 1], [0, 0]]);
  });

  test('multiplying by the identity leaves a matrix unchanged', () => {
    const a = new Matrix([[1, 2, 3], [4, 5, 6]]);
    assertMatrix(Matrix.identity(2).mul(a), [[1, 2, 3], [4, 5, 6]]);
    assertMatrix(a.mul(Matrix.identity(3)), [[1, 2, 3], [4, 5, 6]]);
  });

  for (const name of ['zeros', 'ones', 'identity']) {
    test(`${name} rejects dimensions that are not greater than zero`, () => {
      for (const args of [[0], [-1], [0, 2], [2, 0], [-1, 2], [2, -1]]) {
        assert.throws(() => Matrix[name](...args), RangeError, `${name}(${args})`);
      }
    });

    test(`${name} rejects non-numeric dimensions`, () => {
      assert.throws(() => Matrix[name]('x'), TypeError);
      assert.throws(() => Matrix[name](2, 'x'), TypeError);
      assert.throws(() => Matrix[name](), TypeError);
      assert.throws(() => Matrix[name]([5, 6]), TypeError);
    });
  }
});

describe('at and set', () => {
  for (const [row, col] of [[-1, 0], [0, -1], [2, 0], [0, 3]]) {
    test(`reject out-of-range index [${row}, ${col}]`, () => {
      const m = new Matrix(2, 3);
      assert.throws(() => m.at(row, col), RangeError);
      assert.throws(() => m.set(row, col, 1), RangeError);
    });
  }
});

describe('equals', () => {
  const a = new Matrix([[1, 2], [3, 4]]);

  test('true for identical contents', () => {
    assert.equal(a.equals(new Matrix([[1, 2], [3, 4]])), true);
  });

  test('false when an element differs', () => {
    assert.equal(a.equals(new Matrix([[1, 2], [3, 5]])), false);
  });

  test('false when dimensions differ', () => {
    assert.equal(a.equals(new Matrix(2, 3)), false);
  });
});

test('toString', () => {
  assert.equal(new Matrix([[1, 2], [3, 4]]).toString(), '[ [1, 2], [3, 4] ]');
});

test('T transposes a non-square matrix', () => {
  assertMatrix(new Matrix([[1, 2, 3], [4, 5, 6]]).T, [[1, 4], [2, 5], [3, 6]]);
});

describe('arithmetic', () => {
  const a = new Matrix([[1, 2], [3, 4]]);
  const b = new Matrix([[5, 6], [7, 8]]);

  test('add', () => {
    assertMatrix(a.add(b), [[6, 8], [10, 12]]);
    assertMatrix(a.add(10), [[11, 12], [13, 14]]);
  });

  test('sub', () => {
    assertMatrix(a.sub(b), [[-4, -4], [-4, -4]]);
    assertMatrix(a.sub(1), [[0, 1], [2, 3]]);
  });

  test('times (elementwise)', () => {
    assertMatrix(a.times(b), [[5, 12], [21, 32]]);
    assertMatrix(a.times(2), [[2, 4], [6, 8]]);
  });

  test('mul by a scalar', () => {
    assertMatrix(a.mul(2), [[2, 4], [6, 8]]);
  });

  test('mul by a matrix', () => {
    assertMatrix(a.mul(b), [[19, 22], [43, 50]]);
  });

  test('mul with non-square matrices', () => {
    const row = new Matrix([[1, 2, 3]]);
    const col = new Matrix([4, 5, 6]);
    assertMatrix(row.mul(col), [[32]]);
    assertMatrix(col.mul(row), [[4, 8, 12], [5, 10, 15], [6, 12, 18]]);
  });

  test('operations leave their operands unchanged', () => {
    a.add(b);
    a.sub(b);
    a.times(b);
    assertMatrix(a, [[1, 2], [3, 4]]);
    assertMatrix(b, [[5, 6], [7, 8]]);
  });

  for (const op of ['add', 'sub', 'times', 'mul']) {
    test(`${op} rejects mismatched dimensions`, () => {
      assert.throws(() => new Matrix(2, 3)[op](new Matrix(4, 5)), /dimensions/i);
    });

    test(`${op} rejects unsupported types`, () => {
      assert.throws(() => a[op]('x'), /Found string/);
    });
  }
});
