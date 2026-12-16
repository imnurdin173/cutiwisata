import { api } from "@/lib/axios";
import type { ApiResponse, AuthUser } from "@/types/auth";
import type { UpdateProfileForm, ChangePasswordForm, ChangeEmailForm } from "@/validations/profile.schema";

export const updateProfileApi = async (payload: UpdateProfileForm): Promise<AuthUser> => {
    const {data} = await api.patch<ApiResponse<AuthUser>>("/profile", payload)
    return data.data
}

export const uploadAvatarApi = async (file: File): Promise<AuthUser> => {
    const formData = new FormData()
    formData.append("avatar", file)
    const {data} = await api.patch<ApiResponse<AuthUser>>("/profile/avatar", formData, {
        headers: {"Content-Type": "multipart/form-data"}
    })
    return data.data
}

export const changePasswordApi = async (payload: ChangePasswordForm) => {
    const {data} = await api.patch<ApiResponse<null>>("/profile/password", payload)
    return data
}

export const requestChangeEmailApi = async (payload: ChangeEmailForm):Promise<AuthUser> => {
    const {data} = await api.post<ApiResponse<AuthUser>>("/profile/change-email", payload)
    return data.data
}

export const confirmChangeEmailApi = async (token: string): Promise<AuthUser> => {
    const {data} = await api.post<ApiResponse<AuthUser>>("/profile/verify-change-email", {token})
    return data.data
}