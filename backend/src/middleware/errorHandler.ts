import { Request, Response, NextFunction } from 'express';

interface AppError extends Error {
  statusCode?: number;
  code?: string;
}

/**
 * Global error handler middleware
 */
export function errorHandler(
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.error('Error:', err);

  // Anthropic API errors
  if (err.message?.includes('API') || err.code?.includes('anthropic')) {
    res.status(503).json({
      error: 'Analysis service temporarily unavailable',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
    return;
  }

  // Validation errors
  if (err.message?.includes('required') || err.message?.includes('invalid')) {
    res.status(400).json({
      error: 'Invalid request',
      details: err.message,
    });
    return;
  }

  // Rate limit errors
  if (err.message?.includes('rate') || err.message?.includes('limit')) {
    res.status(429).json({
      error: 'Rate limit exceeded',
      details: 'Please try again later',
    });
    return;
  }

  // Default error response
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: statusCode === 500 ? 'Internal server error' : err.message,
    details: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
}
