class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean;
  public errors: unknown;
  public data: unknown;
  public cause?: Error;

  constructor(
    message: string,
    statusCode = 500,
    isOperational = true,
    errors: object | null = null,
    data: unknown = null,
    cause?: Error,
  ) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype); // Fix prototype chain

    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.errors = errors;
    this.data = data;
    this.cause = cause;

    Error.captureStackTrace(this, this.constructor);
  }
}

export default AppError;
