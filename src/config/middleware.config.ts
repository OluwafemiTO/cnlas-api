import { NextFunction, Request, Response } from "express";

/**
 * Request logging middleware
 */
export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl;
  
  console.log(res);

  res.on('finish', () => {
    console.log(`[${timestamp}] ${method} ${url} -- ${res.statusCode}`);
  });

  next();
};

