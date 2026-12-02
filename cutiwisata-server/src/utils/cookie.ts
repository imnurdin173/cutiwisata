import type { Response } from "express";
import { env } from "../config/env.js";

export const AUTH_COOKIE_NAME = "access_token"
const ONE_DAY_MS = 24 * 60 * 60 * 1000

export const setAuthCookie = (res: Response, token: string): void => {
    res.cookie(AUTH_COOKIE_NAME, token, {
        httpOnly: true,
        secure: env.nodeEnv === "production",
        sameSite: "lax",
        maxAge: ONE_DAY_MS,
        path: "/"
    })
}

export const clearAuthCookie = (res: Response): void => {
    res.clearCookie(AUTH_COOKIE_NAME, {
        httpOnly: true,
        secure: env.nodeEnv === "production",
        sameSite: "lax",
        path: "/"
    })
}