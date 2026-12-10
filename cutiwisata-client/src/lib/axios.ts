import axios from "axios"

export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api",
    withCredentials: true,
    headers: {"Content-Type": "application/json"}
})

export const getErrorMessage = (error: unknown): string => {
    if (axios.isAxiosError(error)) {
        const msg = error.response?.data?.message
        if (typeof msg === "string" && msg.length > 0) return msg
    }
    if (error instanceof Error) return error.message
    return "Terjadi kesalahan jaringan, coba lagi."
}