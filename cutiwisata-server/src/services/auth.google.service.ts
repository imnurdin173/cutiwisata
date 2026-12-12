import { OAuth2Client } from "google-auth-library";
import { env } from "../config/env";
import { prisma } from "../config/prisma";
import type { Role } from "../generated/prisma/enums";
import { AppError } from "../utils/appError";
import { signAccessToken } from "../utils/token";
import type { CompleteTenantProfileInput, GoogleAuthInput } from "../validations/auth.validation";

const verifyGoogleToken = async (idToken: string) => {
  if (!env.googleClientId) throw new AppError(500, "Google Client Id belum diatur");
  const client = new OAuth2Client(env.googleClientId);
  const ticket = await client.verifyIdToken({ idToken, audience: env.googleClientId });
  const payload = ticket.getPayload();
  if (!payload || !payload.email) throw new AppError(401, "Token Google tidak valid");
  return {
    googleId: payload.sub,
    email: payload.email.toLowerCase(),
    name: payload.name ?? null,
    avatar: payload.picture ?? null,
  };
};

const linkExistingGoogleUser = async (existingId: string, googleId: string) => {
    return prisma.user.update({
        where: {id: existingId},
        data: {googleId, isVerified: true},
        include: {tenantProfile: true}
    })
}

const findOrCreateGoogleUser = async (
    profile: Awaited<ReturnType<typeof verifyGoogleToken>>,
    role: Role
) => {
    const existing = await prisma.user.findUnique({
        where: {email: profile.email},
        include: {tenantProfile: true},
    })
    if (!existing) {
        return prisma.user.create({
            data: {...profile, role, authProvider: "GOOGLE", isVerified: true},
            include: {tenantProfile: true}
        })
    }
    if (existing.deletedAt) throw new AppError(403, "Akun telah dinonaktifkan")
    if (existing.role !== role) throw new AppError(403, `Email ini sudah terdaftar sebagai ${existing.role}`)
    return linkExistingGoogleUser(existing.id, existing.googleId ?? profile.googleId)
}

export const loginWithGoogle = async (input: GoogleAuthInput) => {
    const googleProfile = await verifyGoogleToken(input.idToken)
    const user = await findOrCreateGoogleUser(googleProfile, input.role)
    const token = signAccessToken({userId: user.id, email: user.email, role: user.role, isVerified: true})
    const needsTenantProfile = user.role === "TENANT" && !user.tenantProfile
    const {id, name, email, role, isVerified, avatar} = user
    return {token, needsTenantProfile, user: {id, name, email, role, isVerified, avatar}}
}

export const saveGoogleTenantProfile = async (
    userId: string,
    input: CompleteTenantProfileInput
) => {
    const existing = await prisma.tenantProfile.findUnique({where: {userId}})
    if (existing) throw new AppError (409, "Profil bisnis Tenant sudah dilengkapi")
    const {phone, ...profileData} = input
    const [, profile] = await prisma.$transaction([
        prisma.user.update({where: {id: userId}, data: {name: input.businessName, phone}}),
        prisma.tenantProfile.create({data: {userId, ...profileData}})
    ])
    return profile
}