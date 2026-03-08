import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../exceptions/ApiError.ts';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      status: err.statusCode,
      message: err.message,
      timestamp: new Date().toISOString()
    });
  }

  console.error(err);
  return res.status(500).json({
    status: 500,
    message: 'Something went wrong',
    timestamp: new Date().toISOString()
  });
};
