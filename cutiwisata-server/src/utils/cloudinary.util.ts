import dotenv from "dotenv";
import path from "path";
import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";

// function ensureCloudinaryConfig() {
//   if (!process.env.CLOUDINARY_URL) {
//     cloudinary.config({
//       CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
//       CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
//       CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,
//     });
//   }
// }

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

export function uploadBufferToCloudinary(
  buffer: Buffer,
  folder = "cutiwisata/payments"
): Promise<string> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      `Env Cloudinary kosong di ${process.cwd()}/.env -> cloudName:${Boolean(cloudName)}, apiKey:${Boolean(apiKey)}, apiSecret:${Boolean(apiSecret)}`
    );
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
  });

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder }, (error, result) => {
      if (error || !result) {
        return reject(error || new Error("Gagal mengunggah gambar ke Cloudinary."));
      }
      resolve(result.secure_url);
    });
    streamifier.createReadStream(buffer).pipe(stream);
  });
}