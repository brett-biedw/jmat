// @ts-check
/**  Matrix class. 
 *   Represents a mathematical matrix of rows and columns.  
 */

export class Matrix {
    //private members
    #rows = 1;
    #cols = 1;
    #data 


    /* *** Matrix Construction *** */

    /**
     * Create a Matrix.
     * Can create a new matrix either from:
     *    a) a one dimensional array to create a column vector,
     *    b) a two dimensional array,
     *    c) an existing matrix, or
     *    d) the number of rows and columns in a new matrix.
     * @param {number|number[]|number[][]|Matrix} r - Either (a) a one-dimensional array representing a column vector, (b) a two-dimensional array of numbers representing a matrix, (c) a matrix to create a copy of or (d) the number of rows in a new matrix.
     * @param {number} [c] - The number of columns in the new matrix if r is (d) the number of rows.
     * @param {number} [n=0] - The number to fill the matrix with if rows and columns are specified.  Defaults to zero (0).
     * @throws {RangeError} - Throws a range error if two-dimensional array does not have the same number of columns in each row or the row and column lengths are not greater than zero.
     * @throws {TypeError} - Throws a type error if argument types are unsupported.
     */
    constructor(r, c, n = 0) {
        if (r instanceof Matrix) {
            // Matrix constructor 
            this.#rows = r.rows;
            this.#cols = r.cols;
            this.#data = new Array(this.#rows); 
            for (let i = 0; i < this.#rows; i++) {
                this.#data[i] = new Array(this.#cols);
                for (let j = 0; j < this.#cols; j++) {
                    this.#data[i][j] = r.at(i, j);
                }
            }
        } else if (Array.isArray(r)) {
            if (r.length === 0 || (Array.isArray(r[0]) && r[0].length === 0)) {
                throw new RangeError("new Matrix: Array must not be empty.");
            }            
            if (Array.isArray(r[0])) {
                // Array constructor 
                this.#rows = r.length;
                this.#cols = r[0].length;
                this.#data = new Array(this.#rows); 
                for (let i = 0; i < this.#rows; i++) {
                    const a = /** @type {number[][]} */ (r);
                    if (a[i].length !== this.#cols) {
                        throw new RangeError(`new Matrix: All rows must have the same length.  First row has ${this.#cols} columns.  Row ${i} has ${a[i].length} columns.`);
                    }
                    this.#data[i] = new Array(this.#cols);
                    for (let j = 0; j < this.#cols; j++) {
                        this.#data[i][j] = a[i][j];
                    }
                }
            } else {
                // Vector constructor (always created as column vector)
                this.#rows = r.length;
                this.#cols = 1;
                this.#data = new Array(this.#rows); 
                for (let i = 0; i < this.#rows; i++) {
                    this.#data[i] = new Array(1);
                    this.#data[i][0] = r[i];
                }
            }
        } else if (typeof r === "number" && typeof c === "number" && typeof n === "number") {
            // Rows and columns constructor
            if (r <= 0 || c <= 0) {
                throw new RangeError(`new Matrix: The number of rows (${r}) and columns (${c}) must be greater than zero.`);
            }
            this.#rows = r;
            this.#cols = c;
            this.#data = new Array(r);
            for (let i = 0; i < this.#rows; i++) {
                this.#data[i] = new Array(c).fill(n);
            }            
        } else {
            throw new TypeError(`new Matrix: no matching constructor for the provided parameters.`);
        }
    }

   /**
     * Creates a zero matrix.
     * @param {number} r - The number of rows in a new matrix.
     * @param {number} [c] - The number of columns in the new matrix.  If not specified, a square matrix with r columns.
     * @returns {Matrix} Matrix with the specified number of rows and columns with all values set to zero.
     * @throws {TypeError} - Throws a type error if the row and columns are not numbers.
     * @throws {RangeError} - Throws a range error if the row and column lengths are not greater than zero.
     */    
    static zeros(r, c = r) {     
        if (typeof r !== "number" || typeof c !== "number") {
            throw new TypeError(`Matrix.zeros: Number of rows (${r}) and columns (${c}) must be numbers.`);
        } 
        if (r <= 0 || c <= 0) {
            throw new RangeError(`Matrix.zeros: The number of rows (${r}) and columns (${c}) must be greater than zero.`);
        }        
        return new Matrix(r, c, 0);
    }

   /**
     * Creates a ones matrix.
     * @param {number} r - The number of rows in a new matrix.
     * @param {number} [c] - The number of columns in the new matrix.  If not specified, a square matrix with r columns.
     * @returns {Matrix} Matrix with the specified number of rows and columns with all values set to one.
     * @throws {TypeError} - Throws a type error if the row and columns are not numbers.
     * @throws {RangeError} - Throws a range error if the row and column lengths are not greater than zero.
     */    
    static ones(r, c = r) { 
        if (typeof r !== "number" || typeof c !== "number") {
            throw new TypeError(`Matrix.ones: Number of rows (${r}) and columns (${c}) must be numbers.`);
        } 
        if (r <= 0 || c <= 0) {
            throw new RangeError(`Matrix.ones: The number of rows (${r}) and columns (${c}) must be greater than zero.`);
        }        
        return new Matrix(r, c, 1);
    }


   /**
     * Creates an identity matrix.
     * @param {number} r - The number of rows in a new matrix.
     * @param {number} [c] - The number of columns in the new matrix.  If not specified, a square matrix with r columns.
     * @returns {Matrix} Matrix with the specified number of rows and columns with ones on the diagonal and all other values set to zero.
     * @throws {TypeError} - Throws a type error if the row and columns are not numbers.
     * @throws {RangeError} - Throws a range error if the row and column lengths are not greater than zero.
     */    
    static identity(r, c = r) { 
        if (typeof r !== "number" || typeof c !== "number") {
            throw new TypeError(`Matrix.identity: Number of rows (${r}) and columns (${c}) must be numbers.`);
        } 
        if (r <= 0 || c <= 0) {
            throw new RangeError(`Matrix.identity: The number of rows (${r}) and columns (${c}) must be greater than zero.`);
        }        
        const m = new Matrix(r, c, 0);
        for (let i = 0; i < (r >= c ? c : r); i++) {
            m.set(i, i, 1);

        }
        return m;
    }    


    /* *** Matrix properties *** */

   /**
     * Get the number of rows in the matrix.
     * @returns {number} The number of rows.
     */    
    get rows() { return this.#rows; }

   /**
     * Get the number of columns in the matrix.
     * @returns {number} The number of columns.
     */    
    get cols() { return this.#cols; }


   /**
     * Get the size of the matrix as an array.
     * @returns {[number, number]} with the first element being the number of rows and the second the number of columns.
     */
    get size() {
        return [this.rows, this.cols];
    } 


    
   /**
     * Gets the element of the matrix at the specified coordinates.
     * @param {number} row - matrix row index.
     * @param {number} col - matrix column index.
     * @returns {number} the element at [row][col].
     * @throws {RangeError} - Throws a range error if the row and column parameters are outside the bounds of the matrix.
     */    
    at(row, col) { 
        if (row < 0 || row >= this.#rows || col < 0 || col >= this.#cols) {
            throw new RangeError(`Matrix.at: Index out of range.  Expected [${this.#rows}, ${this.#cols}].  Found [${row}, ${col}].`);
        }
        return this.#data[row][col];
    }

   /**
     * Sets the element of the matrix at the specified coordinates.
     * @param {number} row - matrix row index.
     * @param {number} col - matrix column index.
     * @param {number} value - value to set at [row][col].
     * @throws {RangeError} - Throws a range error if the row and column parameters are outside the bounds of the matrix.
     */    
    set(row, col, value) { 
        if (row < 0 || row >= this.#rows || col < 0 || col >= this.#cols) {
            throw new RangeError(`Matrix.set: Index out of range.  Expected [${this.#rows}, ${this.#cols}].  Found [${row}, ${col}].`);
        }
        this.#data[row][col] = value;
    }

   /**
     * Checks if two matrices are equal.  Does a deep check of each element.
     * @param {Matrix} matrix - matrix to compare with this one
     * @returns {boolean} returns true if the matrices are the same size and all elements are equal.
     */    
    equals(matrix) {
        //check matrix has the same dimensions
        if (matrix.rows !== this.#rows || matrix.cols !== this.#cols) {
            return false;
        }
        // check all elements are equal
        for (let i = 0; i < this.#rows; i++) {
            for (let j = 0; j < this.#cols; j++) {
                if (matrix.at(i, j) !== this.#data[i][j]) {
                    return false;
                }
            }
        } //end for
        return true;
    }

   /**
     * Returns the matrix as a string.  
     * @returns {string} returns the matrix in [[0,..,cols],[rows,...,columns]] format.
     */    
    toString() {
        const rows = this.#data.map(row => `[${row.join(", ")}]`);
        return `[ ${rows.join(", ")} ]`;
    }


    /** 
     * Transposes a matrix by swapping rows and columns 
     * @returns {Matrix} returns new Matrix with element [i][j] equal to this matrix [j][i] value.
     */
    get T() {
        const m = new Matrix(this.#cols, this.#rows);
        for (let i = 0; i < this.#rows; i++) {
            for (let j = 0; j < this.#cols; j++) {
                m.#data[j][i] = this.#data[i][j];
            }
        } //end for
        return m;
    } //end T()



    /* *** Matrix addition, subtract and multiplication *** */



   /**
     * Adds a matrix to this matrix.
     * @param {Matrix|number} matrix - matrix with the same dimensions as this.  Alternatively, pass a number to add a scalar value to all elements.
     * @returns {Matrix} returns new Matrix equal to the matrix parameter added to this matrix.
     * @throws {TypeError} - Throws a type error if parameter is not a matrix or scalar value.
     * @throws {RangeError} - Throws a range error if the row and column dimensions are not equal.
     */    
    add(matrix) {
        if (!(matrix instanceof Matrix || typeof matrix === "number")) {
            throw new TypeError(`Matrix.add: Unsupported type.  Expected Matrix or number.  Found ${typeof matrix}.`);
        } else {
            const m = new Matrix(this);
            if (typeof matrix === "number") {
                /* Scalar addition */
                for (let i = 0; i < this.#rows; i++) {
                    for (let j = 0; j < this.#cols; j++) {
                        m.#data[i][j] += matrix;
                    }
                } //end for
            } else {
                /*  Matrix addition */
                if (this.#rows !== matrix.rows 
                    || this.#cols !== matrix.cols) {
                    throw new RangeError(`Matrix.add: Dimensions do not match. Matrix [${this.#rows}, ${this.#cols}] cannot be added to Matrix [${matrix.rows}, ${matrix.cols}].`);
                } else {
                    for (let i = 0; i < this.#rows; i++) {
                        for (let j = 0; j < this.#cols; j++) {
                            m.#data[i][j] += matrix.#data[i][j];
                        }
                    } //end for
                } //end if
            } //end if
            return m;
        } //end if
    } //end add()


   /**
     * Subtracts a matrix from this matrix.
     * @param {Matrix|number} matrix - matrix with the same dimensions as this.  Alternatively, pass a number to subtract a scalar value from all elements.
     * @returns {Matrix} returns new Matrix equal to the matrix parameter subtracted from this matrix.
     * @throws {TypeError} - Throws a type error if parameter is not a matrix or scalar value.
     * @throws {RangeError} - Throws a range error if the row and column dimensions are not equal.
     */    
    sub(matrix) {
        if (!(matrix instanceof Matrix || typeof matrix === "number")) {
            throw new TypeError(`Matrix.sub: Unsupported type.  Expected Matrix or number.  Found ${typeof matrix}.`);
        } else {
            const m = new Matrix(this);
            if (typeof matrix === "number") {
                /* Scalar subtraction */
                for (let i = 0; i < this.#rows; i++) {
                    for (let j = 0; j < this.#cols; j++) {
                        m.#data[i][j] -= matrix;
                    }
                } //end for
            } else {
                /*  Matrix subtraction */
                if (this.#rows !== matrix.rows 
                    || this.#cols !== matrix.cols) {
                    throw new RangeError(`Matrix.sub: Dimensions do not match. From Matrix [${this.#rows}, ${this.#cols}], Matrix [${matrix.rows}, ${matrix.cols}] cannot be subtracted.`);
                } else {
                    for (let i = 0; i < this.#rows; i++) {
                        for (let j = 0; j < this.#cols; j++) {
                            m.#data[i][j] -= matrix.#data[i][j];
                        }
                    } //end for
                } //end if
            } //end if
            return m;
        } //end if
    } //end sub()   

    

   /**
     * Matrix multiplication.
     * @param {Matrix|number} matrix - matrix with the same number of rows as this matrices columns.  Alternatively, pass a number to multiply each element of this matrix by a scalar value.
     * @returns {Matrix} returns new Matrix equal to this matrix multiplied by the matrix parameter.
     * @throws {TypeError} - Throws a type error if parameter is not a matrix or scalar value.
     * @throws {RangeError} - Throws a range error if the inner dimensions are not equal.
     */    
    mul(matrix) {
        if (!(matrix instanceof Matrix  || typeof matrix === "number")) {
            throw new TypeError(`Matrix.mul: Unsupported type.  Expected Matrix or number.  Found ${typeof matrix}.`);
        } else {
            if (typeof matrix === "number") {
                /* Scalar multiplication */
                const m = new Matrix(this);
                for (let i = 0; i < this.#rows; i++) {
                    for (let j = 0; j < this.#cols; j++) {
                        m.#data[i][j] *= matrix;
                    }
                } //end for
                return m;
            } else {
                if (this.#cols !== matrix.rows) {
                    throw new RangeError(`Matrix.mul: Inner dimensions do not match.  Cannot multiply [${this.#rows}, ${this.#cols}] by [${matrix.#rows}, ${matrix.#cols}].`);
                } else {
                    //multiply this[i, k] * matrix[k, j]
                    const m = new Matrix(this.#rows, matrix.cols, 0);
                    for (let i = 0; i < this.#rows; i++) {
                        for (let j = 0; j < matrix.cols; j++) {
                            for (let k = 0; k < this.#cols; k++) {                        
                                m.#data[i][j] += this.#data[i][k] * matrix.#data[k][j];
                            }
                        }
                    }
                    return m;
                }
            } //end if
        }
    } //end mul()   

    /**
     * Elementwise matrix multiplication.  Otherwise known as the Hadamard Product.
     * @param {Matrix|number} matrix - matrix with the same dimensions as this.    Alternatively, pass a number to multiply each element of this matrix by a scalar value.
     * @returns {Matrix} returns new Matrix equal to this matrix [i][j] value multiplied element wise by the matrix parameter's [i][j] value.
     * @throws {TypeError} - Throws a type error if parameter is not a matrix or scalar value.
     * @throws {RangeError} - Throws a range error if the row and column dimensions are not equal.
     */    
    times(matrix) {
        if (!(matrix instanceof Matrix || typeof matrix === "number")) {
            throw new TypeError(`Matrix.times: Unsupported type.  Expected Matrix or number.  Found ${typeof matrix}.`);
        } else {
            const m = new Matrix(this);
            if (typeof matrix === "number") {
                /* Scalar multiplication */
                for (let i = 0; i < this.#rows; i++) {
                    for (let j = 0; j < this.#cols; j++) {
                        m.#data[i][j] *= matrix;
                    }
                } //end for
            } else {
                /*  Matrix elementwise multiplication */
                if (this.#rows !== matrix.rows 
                    || this.#cols !== matrix.cols) {
                    throw new RangeError(`Matrix.times: Dimensions do not match. Matrix [${this.#rows}, ${this.#cols}] cannot be multiplied elementwise by Matrix [${matrix.rows}, ${matrix.cols}].`);
                } else {
                    for (let i = 0; i < this.#rows; i++) {
                        for (let j = 0; j < this.#cols; j++) {
                            m.#data[i][j] *= matrix.#data[i][j];
                        }
                    } //end for
                } //end if
            } //end if
            return m;
        } //end if
    } //end times()      


    /* *** Matrix solving and division *** */

    /**
     * LU decomposition with partial pivoting.  Finds P * A = L * U, where A is this (square) matrix.
     * L (ones on the diagonal, not stored) and U are packed together into a single array.
     * @returns {{lu: number[][], perm: number[], sign: number, singular: boolean}} lu is the packed decomposition, perm[i] is the row of A
     *     that was moved to row i, sign is -1 for an odd number of row swaps (otherwise 1) and singular is true if a pivot is effectively zero.
     */
    #lu() {
        const n = this.#rows;
        /** @type {number[][]} */
        const lu = this.#data.map(row => [...row]); //copy, as the decomposition is done in place
        const perm = lu.map((_, i) => i);
        let sign = 1;
        let singular = false;

        // Rounding means pivots are rarely exactly zero, so compare to a tolerance scaled to the matrix.
        let largest = 0;
        for (const row of lu) {
            for (const value of row) {
                largest = Math.max(largest, Math.abs(value));
            }
        } //end for
        const tolerance = n * Number.EPSILON * largest;

        for (let k = 0; k < n; k++) {
            // Use the largest value in the column as the pivot
            let p = k;
            for (let i = k + 1; i < n; i++) {
                if (Math.abs(lu[i][k]) > Math.abs(lu[p][k])) {
                    p = i;
                }
            }
            if (p !== k) {
                [lu[k], lu[p]] = [lu[p], lu[k]];
                [perm[k], perm[p]] = [perm[p], perm[k]];
                sign = -sign;
            }
            if (Math.abs(lu[k][k]) <= tolerance) {
                singular = true;
            }
            if (lu[k][k] === 0) {
                continue; //the rest of the column is also zero, so there is nothing to eliminate
            }
            // Eliminate the column below the pivot
            for (let i = k + 1; i < n; i++) {
                lu[i][k] /= lu[k][k];
                for (let j = k + 1; j < n; j++) {
                    lu[i][j] -= lu[i][k] * lu[k][j];
                }
            }
        } //end for
        return { lu, perm, sign, singular };
    } //end #lu()

    /**
     * Solves this * X = b.  The caller must check the dimensions first.
     * @param {Matrix} b - matrix with the same number of rows as this (square) matrix.
     * @param {string} caller - name of the calling method, for the error message.
     * @returns {Matrix} returns new Matrix X.
     * @throws {Error} - Throws an error if this matrix is singular.
     */
    #solve(b, caller) {
        const { lu, perm, singular } = this.#lu();
        if (singular) {
            throw new Error(`Matrix.${caller}: Matrix is singular, or too close to singular to solve accurately.`);
        }
        const n = this.#rows;
        const x = new Matrix(n, b.cols);
        for (let j = 0; j < b.cols; j++) {
            // Forward substitution: L * Y = P * b
            for (let i = 0; i < n; i++) {
                let sum = b.#data[perm[i]][j];
                for (let k = 0; k < i; k++) {
                    sum -= lu[i][k] * x.#data[k][j];
                }
                x.#data[i][j] = sum;
            }
            // Back substitution: U * X = Y
            for (let i = n - 1; i >= 0; i--) {
                let sum = x.#data[i][j];
                for (let k = i + 1; k < n; k++) {
                    sum -= lu[i][k] * x.#data[k][j];
                }
                x.#data[i][j] = sum / lu[i][i];
            }
        } //end for
        return x;
    } //end #solve()

    /**
     * Solves the system of linear equations this * X = matrix.  Also known as left division.  This matrix must be square.
     * @param {Matrix} matrix - right hand side, with the same number of rows as this matrix.  Each column is solved separately.
     * @returns {Matrix} returns new Matrix X, where this matrix multiplied by X equals the matrix parameter.
     * @throws {TypeError} - Throws a type error if parameter is not a matrix.
     * @throws {RangeError} - Throws a range error if this matrix is not square or the number of rows are not equal.
     * @throws {Error} - Throws an error if this matrix is singular.
     */
    solve(matrix) {
        if (!(matrix instanceof Matrix)) {
            throw new TypeError(`Matrix.solve: Unsupported type.  Expected Matrix.  Found ${typeof matrix}.`);
        }
        if (this.#rows !== this.#cols) {
            throw new RangeError(`Matrix.solve: Matrix must be square.  Found [${this.#rows}, ${this.#cols}].`);
        }
        if (this.#rows !== matrix.rows) {
            throw new RangeError(`Matrix.solve: Row dimensions do not match.  Cannot solve Matrix [${this.#rows}, ${this.#cols}] for Matrix [${matrix.rows}, ${matrix.cols}].`);
        }
        return this.#solve(matrix, "solve");
    } //end solve()

    /**
     * Matrix division.  Also known as right division.  Equivalent to multiplying this matrix by the inverse of the matrix parameter.
     * @param {Matrix|number} matrix - square matrix with the same number of columns as this.  Alternatively, pass a number to divide each element of this matrix by a scalar value.
     * @returns {Matrix} returns new Matrix X, where X multiplied by the matrix parameter equals this matrix.
     * @throws {TypeError} - Throws a type error if parameter is not a matrix or scalar value.
     * @throws {RangeError} - Throws a range error if dividing by zero, the matrix parameter is not square or the number of columns are not equal.
     * @throws {Error} - Throws an error if the matrix parameter is singular.
     */
    div(matrix) {
        if (typeof matrix === "number") {
            /* Scalar division */
            if (matrix === 0) {
                throw new RangeError("Matrix.div: Cannot divide by zero.");
            }
            const m = new Matrix(this);
            for (let i = 0; i < this.#rows; i++) {
                for (let j = 0; j < this.#cols; j++) {
                    m.#data[i][j] /= matrix;
                }
            } //end for
            return m;
        }
        if (!(matrix instanceof Matrix)) {
            throw new TypeError(`Matrix.div: Unsupported type.  Expected Matrix or number.  Found ${typeof matrix}.`);
        }
        if (matrix.rows !== matrix.cols) {
            throw new RangeError(`Matrix.div: Divisor must be square.  Found [${matrix.rows}, ${matrix.cols}].`);
        }
        if (this.#cols !== matrix.cols) {
            throw new RangeError(`Matrix.div: Column dimensions do not match.  Cannot divide Matrix [${this.#rows}, ${this.#cols}] by Matrix [${matrix.rows}, ${matrix.cols}].`);
        }
        // X * B = A is the same as B.T * X.T = A.T
        return matrix.T.#solve(this.T, "div").T;
    } //end div()

    /**
     * Matrix inverse.  To solve equations use solve() or div() instead, which are faster and more accurate than multiplying by the inverse.
     * @returns {Matrix} returns new Matrix, which gives the identity matrix when multiplied by this matrix.
     * @throws {RangeError} - Throws a range error if this matrix is not square.
     * @throws {Error} - Throws an error if this matrix is singular.
     */
    inv() {
        if (this.#rows !== this.#cols) {
            throw new RangeError(`Matrix.inv: Matrix must be square.  Found [${this.#rows}, ${this.#cols}].`);
        }
        return this.#solve(Matrix.identity(this.#rows), "inv");
    } //end inv()

    /**
     * Matrix determinant.
     * @returns {number} returns the determinant.  Rounding can give a very small number instead of zero for a singular matrix.
     * @throws {RangeError} - Throws a range error if this matrix is not square.
     */
    det() {
        if (this.#rows !== this.#cols) {
            throw new RangeError(`Matrix.det: Matrix must be square.  Found [${this.#rows}, ${this.#cols}].`);
        }
        const { lu, sign } = this.#lu();
        let d = sign;
        for (let i = 0; i < this.#rows; i++) {
            d *= lu[i][i];
        }
        return d === 0 ? 0 : d; //avoids returning negative zero
    } //end det()

}
