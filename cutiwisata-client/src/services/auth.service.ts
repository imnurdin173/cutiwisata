import { api } from "@/lib/axios";
import type { ApiResponse, AuthUser, GoogleLoginResult, UserRole } from "@/types/auth";
import type { CompleteTenantForm, LoginForm, ResetPasswordForm, VerifyTenantForm, VerifyUserForm } from "@/validations/auth.schema";

export const registerByRoleApi = async (role: UserRole, email: string) => {
  const path = role === "TENANT" ? "/auth/tenant/register" : "/auth/user/register";
  const { data } = await api.post<ApiResponse<null>>(path, { email });
  return data;
};

export const resendVerifyApi = async (email: string) => {
  const { data } = await api.post<ApiResponse<null>>("/auth/resend-verification", { email });
  return data;
};

export const checkVerifyTokenApi = async (token: string) => {
  const { data } = await api.get<ApiResponse<{ email: string; role: UserRole }>>("/auth/verify-email/check", { params: { token } });
  return data.data;
};

export const verifyUserApi = async (token: string, payload: VerifyUserForm) => {
  const { data } = await api.post<ApiResponse<null>>("/auth/user/verify-email", { token, ...payload });
  return data;
};

export const verifyTenantApi = async (token: string, payload: VerifyTenantForm) => {
  const { data } = await api.post<ApiResponse<null>>("/auth/tenant/verify-email", {
    token,
    ...payload,
  });
  return data;
};

export const loginByRoleApi = async (role: UserRole, payload: LoginForm) => {
  const path = role === "TENANT" ? "/auth/tenant/login" : "/auth/user/login";
  const { data } = await api.post<ApiResponse<AuthUser>>(path, payload);
  return data.data;
};

export const googleLoginApi = async (idToken: string, role: UserRole) => {
  const { data } = await api.post<ApiResponse<GoogleLoginResult>>("/auth/google", {
    idToken,
    role,
  });
  return data.data;
};

export const completeTenantProfileApi = async (payload: CompleteTenantForm) => {
  const { data } = await api.post<ApiResponse<unknown>>("/auth/temant/complete-profile", payload);
  return data;
};

export const getMeApi = async () => {
  const { data } = await api.get<ApiResponse<AuthUser>>("/auth/me");
  return data.data;
};

export const logoutApi = async () => {
  const { data } = await api.post<ApiResponse<null>>("/auth/logout");
  return data;
};

export const forgotPasswordApi = async (email: string) => {
  const { data } = await api.post<ApiResponse<null>>("/auth/forgot-password", { email });
  return data;
};

export const checkResetTokenApi = async (token: string) => {
  const { data } = await api.get<ApiResponse<null>>("/auth/reset-password/check", { params: { token } });
  return data;
};

export const resetPasswordApi = async (token: string, payload: ResetPasswordForm) => {
  const { data } = await api.post<ApiResponse<null>>("/auth/reset-password", { token, ...payload });
  return data;
};
