import { type Request, type Response, type NextFunction } from "express";

function logger(req: Request, res: Response, next: NextFunction): void {
  const startTime = Date.now();

  res.on("finish", () => {
    const elapsed = Date.now() - startTime;
    console.log(
      `${req.method} ${req.originalUrl} ${res.statusCode} - ${elapsed}ms`,
    );
  });

  next();
}

export default logger;
