import AppError from "./app_error.js";

export class NOTFOUND extends AppError {
    constructor(message = "NOT_FOUND") {
        super(message, 404)
    }
}
export class FORBIDDEN extends AppError {
    constructor(message = "FORBIDDEN") {
        super(message, 403)
    }
}
export class UNAUTHORIZED extends AppError {
    constructor(message = "UNAUTHORIZED") {
        super(message, 401)
    }
}
export class CONFLICT extends AppError {
    constructor(message = "CONFLICT") {
        super(message, 409)
    }
}
export class VALIDATION extends AppError {
    constructor(message = "INVALID_INPUT") {
        super(message, 400)
    }
}