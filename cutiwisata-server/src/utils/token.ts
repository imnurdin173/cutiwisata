import crypto from "node:crypto"
import jwt from "jsonwebtoken"
import {env} from "../config/env.js"
import type { Role } from "../generated/prisma/enums.js"

export interface JwtPayloadData {
    userId: string
    email: string
    role: Role
    isVerified: boolean
}

export const signAccessToken = (payload: JwtPayloadData): string => {
    return jwt.sign(payload, env.jwtSecret, {expiresIn: "1d"})
}

export const verifyAccessToken = (token: string): JwtPayloadData => {
    return jwt.verify(token, env.jwtSecret) as JwtPayloadData
}

export const hashToken = (rawToken: string): string => {
    return crypto.createHash("sha256").update(rawToken).digest("hex")
}

export const generateRandomToken = () => {
    const rawToken = crypto.randomBytes(32).toString("hex")
    const tokenHash = hashToken(rawToken)
    return {rawToken, tokenHash}
}