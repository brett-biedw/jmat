// @ts-check
/**  Matrix class. 
 *   Represents a mathematical matrix of rows and columns.  
 */

export class Matrix {
    //private members
    #rows = 1;
    #cols = 1;
    #data 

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
     * @returns {Matrix} Matrix with the specified number of rows and columns with ones on the diagonal and all other values set to zer0.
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
        

}

