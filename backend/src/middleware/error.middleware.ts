import{
    Request,
    Response,
    NextFunction,
    ErrorRequestHandler,
} from "express";

export const notFoundHandler = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.method} ${req.originalUrl}`,
    });
};

export const errorHandler: ErrorRequestHandler = (
    error,
    _req,
    res,
    _next
) => {
    console.error(error);

    res.status(500).json({
        success: false,
        message: "Internal Server Error",
    });
};