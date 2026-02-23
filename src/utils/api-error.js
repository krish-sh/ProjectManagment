class ApiError extends Error {
  constructor(
    StatusCode,
    message = "Something went wrong",
    error = [],
    stack = "",
  ) {
    super(message);
    this.StatusCode = StatusCode;
    this.data = null;
    this.message = message;
    this.Success = false;
    this.error = error;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.stack);
    }
  }
}

export { ApiError };
