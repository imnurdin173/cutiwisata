export type UserRole = "USER" | "TENANT"

export interface TenantProfileData {
    id: string
    businessName: string
    address: string
    bankName: string
    bankAccountNumber: string
    bankAccountHolder: string
}

export interface AuthUser {
    id: string
    name: string | null
    email: string
    phone: string | null
    role: UserRole
    authProvider: "EMAIL" | "GOOGLE"
    isVerified: boolean
    avatar: string | null
    tenantProfile?: TenantProfileData | null
}

export interface ApiResponse<T = unknown> {
    success: boolean
    message: string
    data: T
}

export interface GoogleLoginResult {
    user: AuthUser
    needsTenantProfile: boolean
}