import type { Request, Response, NextFunction } from "express";
import type { Role } from "../generated/prisma/enums";
import { AUTH_COOKIE_NAME } from "../utils/cookie";
import { verifyAccessToken, type JwtPayloadData } from "../utils/token";
import { AppError } from "../utils/appError";

declare global {
    namespace Express {
        interface Request {
            user?: JwtPayloadData
        }
    }
}

export const authenticate = (req: Request, _res: Response, next: NextFunction): void => {
    const token = req.cookies?.[AUTH_COOKIE_NAME] as string | undefined
    if (!token) throw new AppError(401, "Silakan login terlebih dahulu")

        try {
            req.user = verifyAccessToken(token)
            next()
        } catch (error) {
            throw new AppError(401, "Sesi tidak valid atau sudah berakhir")
        }
}

export const authorizeRoles = (...allowedRoles: Role[]) => {
    return (req: Request, _res: Response, next: NextFunction): void => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            throw new AppError (403, "Anda tidak memiliki akses ke fitur ini")
        }
        (next)
    }
}