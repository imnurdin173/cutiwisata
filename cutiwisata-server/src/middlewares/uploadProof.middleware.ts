import multer from "multer";
const ALLOWED_MIMES = ["image/jpeg", "image/png", "image/webp"];

export const uploadProofMiddleware = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 2 * 1024 * 1024},
    fileFilter: (_req, file, cb) => {
        if (!ALLOWED_MIMES.includes(file.mimetype)) {
            return cb(new Error("Format file wajib JPG, PNG, atau WEBP"));
        }
        cb(null, true);
    },
}).single("paymentProof");

