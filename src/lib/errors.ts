import { ErrorCode, ErrorCodes } from "./error-codes";

export class AppError extends Error {
  public readonly code: ErrorCode;
  public readonly statusCode: number;

  constructor(message: string, code: ErrorCode = ErrorCodes.INTERNAL_ERROR, statusCode = 500) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ValidationError extends AppError {
  public readonly errors: Record<string, string[]>;

  constructor(message: string, errors: Record<string, string[]> = {}) {
    super(message, ErrorCodes.VALIDATION_ERROR, 400);
    this.errors = errors;
  }
}

export class AuthenticationError extends AppError {
  constructor(message = "Unauthorized access request") {
    super(message, ErrorCodes.AUTHENTICATION_ERROR, 401);
  }
}

export class DatabaseError extends AppError {
  constructor(message = "Database persistence failed") {
    super(message, ErrorCodes.DATABASE_ERROR, 500);
  }
}

export class InventoryError extends AppError {
  constructor(message = "Product variant stock allocation failed") {
    super(message, ErrorCodes.INVENTORY_OUT_OF_STOCK, 409);
  }
}

export class PaymentError extends AppError {
  constructor(message = "Payment processing failed", code: ErrorCode = ErrorCodes.PAYMENT_FAILED, statusCode = 400) {
    super(message, code, statusCode);
  }
}

export class CouponError extends AppError {
  constructor(message = "Coupon validation failed", code: ErrorCode = ErrorCodes.COUPON_INVALID, statusCode = 400) {
    super(message, code, statusCode);
  }
}

export class WebhookError extends AppError {
  constructor(message = "Webhook verification failed", code: ErrorCode = ErrorCodes.WEBHOOK_INVALID_SIGNATURE, statusCode = 400) {
    super(message, code, statusCode);
  }
}
