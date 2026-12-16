// import type { NextFunction, Request, Response } from "express";

// export function devAuthFallback(req: Request, _res: Response, next: NextFunction) {
//   if (process.env.NODE_ENV != "production" && !req.user) {
//     req.user = {
//       userId:
//         (req.headers["x-mock-user-id"] as string) ||
//         "11111111-1111-4111-8111-111111111111",
//       email: "budi.tamu@cutiwisata.id",
//       role: "USER",
//       isVerified: true,
//     };
//   }
//   next();
// }
