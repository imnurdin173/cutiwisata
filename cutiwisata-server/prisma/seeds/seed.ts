import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../src/generated/prisma/client";
import {
  Role,
  AuthProvider,
  PriceAdjustmentType,
  PeakSeasonScope,
  MediaType,
  BookingStatus,
  PaymentMethod,
} from "../../src/generated/prisma/enums";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

export const SEED_IDS = {
  USER_VERIFIED: "11111111-1111-4111-8111-111111111111",
  USER_UNVERIFIED: "22222222-2222-4222-8222-222222222222",
  TENANT_USER: "33333333-3333-4333-8333-333333333333",
  TENANT_PROFILE: "44444444-4444-4444-8444-444444444444",
  CATEGORY_VILA: "55555555-5555-4555-8555-555555555555",
  PROPERTY_PINUS: "66666666-6666-4666-8666-666666666666",
  ROOM_UTAMA: "77777777-7777-4777-8777-777777777777",
  PEAK_NATARU: "88888888-8888-4888-8888-888888888888",
  BOOKING_SAMPLE: "99999999-9999-4999-8999-999999999999",
};

async function seedUsersAndTenant() {
  // 1. Tamu terverifikasi (untuk uji buat reservasi & unggah bukti bayar)
  await prisma.user.upsert({
    where: { email: "budi.tamu@cutiwisata.id" },
    update: {},
    create: {
      id: SEED_IDS.USER_VERIFIED,
      name: "Budi Santoso",
      email: "budi.tamu@cutiwisata.id",
      phone: "081234567890",
      role: Role.USER,
      authProvider: AuthProvider.EMAIL,
      isVerified: true,
    },
  });

  // 2. Tamu belum terverifikasi (untuk uji penolakan akses reservasi)
  await prisma.user.upsert({
    where: { email: "siti.baru@cutiwisata.id" },
    update: {},
    create: {
      id: SEED_IDS.USER_UNVERIFIED,
      name: "Siti Aminah",
      email: "siti.baru@cutiwisata.id",
      phone: "081298765432",
      role: Role.USER,
      authProvider: AuthProvider.EMAIL,
      isVerified: false,
    },
  });

  // 3. Pemilik properti (Tenant + TenantProfile lengkap dengan rekening tujuan transfer)
  await prisma.user.upsert({
    where: { email: "kang.asep@cutiwisata.id" },
    update: {},
    create: {
      id: SEED_IDS.TENANT_USER,
      name: "Kang Asep",
      email: "kang.asep@cutiwisata.id",
      phone: "081987654321",
      role: Role.TENANT,
      authProvider: AuthProvider.EMAIL,
      isVerified: true,
      tenantProfile: {
        create: {
          id: SEED_IDS.TENANT_PROFILE,
          businessName: "Pinus Lembang Hospitality",
          address: "Jl. Raya Tangkuban Perahu No. 88, Lembang, Kab. Bandung Barat",
          bankName: "BCA",
          bankAccountNumber: "1234567890",
          bankAccountHolder: "Asep Sunandar / Pinus Lembang",
        },
      },
    },
  });
}

async function seedPropertyAndRooms() {
  const category = await prisma.propertyCategory.upsert({
    where: { slug: "vila-penginapan" },
    update: {},
    create: {
      id: SEED_IDS.CATEGORY_VILA,
      tenantId: SEED_IDS.TENANT_PROFILE,
      name: "Vila & Penginapan",
      slug: "vila-penginapan",
      description: "Akomodasi vila keluarga dan penginapan nyaman.",
    },
  });

  await prisma.property.upsert({
    where: { slug: "vila-pinus-lembang-asri" },
    update: {},
    create: {
      id: SEED_IDS.PROPERTY_PINUS,
      tenantId: SEED_IDS.TENANT_PROFILE,
      categoryId: category.id,
      name: "Vila Pinus Lembang Asri",
      slug: "vila-pinus-lembang-asri",
      description: "Vila kayu sejuk di tengah hutan pinus Cikole Lembang dengan area api unggun.",
      houseRules: "Check-in pukul 14.00 WIB, Check-out pukul 12.00 WIB. Dilarang membawa hewan peliharaan.",
      address: "Jl. Raya Tangkuban Perahu No. 88, Cikole, Kec. Lembang",
      city: "Kabupaten Bandung Barat",
      province: "Jawa Barat",
      latitude: -6.784512,
      longitude: 107.649821,
      media: {
        create: [
          {
            type: MediaType.IMAGE,
            url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739",
            isPrimary: true,
            sortOrder: 0,
          },
        ],
      },
    },
  });

  await prisma.roomType.upsert({
    where: { id: SEED_IDS.ROOM_UTAMA },
    update: {},
    create: {
      id: SEED_IDS.ROOM_UTAMA,
      propertyId: SEED_IDS.PROPERTY_PINUS,
      name: "Vila Utama (3 Kamar Tidur)",
      description: "Kapasitas maksimal 8 tamu dengan dapur pribadi, balkon hutan pinus, dan sarapan.",
      basePrice: 1500000,
      capacity: 8,
      totalUnits: 2,
      peakSeasonRates: {
        create: {
          id: SEED_IDS.PEAK_NATARU,
          name: "Libur Natal & Tahun Baru",
          description: "Kenaikan tarif 20% selama libur akhir tahun",
          startDate: new Date("2026-12-20"),
          endDate: new Date("2027-01-03"),
          scope: PeakSeasonScope.ALL_DATES,
          adjustmentType: PriceAdjustmentType.PERCENTAGE,
          value: 20,
        },
      },
      availabilities: {
        create: {
          date: new Date("2026-12-15"),
          isAvailable: false,
          reason: "Perawatan rutin jaringan air & taman",
        },
      },
    },
  });
}

async function seedSampleBooking() {
  const oneHourFromNow = new Date(Date.now() + 60 * 60 * 1000);

  // Sample booking berstatus WAITING_PAYMENT untuk langsung menguji halaman unggah bukti bayar
  await prisma.booking.upsert({
    where: { bookedNumber: "CW-20261207-0001" },
    update: { paymentDeadline: oneHourFromNow, status: BookingStatus.WAITING_PAYMENT },
    create: {
      id: SEED_IDS.BOOKING_SAMPLE,
      bookedNumber: "CW-20261207-0001",
      userId: SEED_IDS.USER_VERIFIED,
      roomTypeId: SEED_IDS.ROOM_UTAMA,
      checkIn: new Date("2026-12-22"),
      checkOut: new Date("2026-12-24"),
      nights: 2,
      guestQty: 4,
      roomTotal: 3000000,
      discountAmount: 0,
      totalPrice: 3600000,
      priceBreakdown: {
        basePricePerNight: 1500000,
        nights: 2,
        peakSeasonAdjustment: 600000,
        peakSeasonLabel: "Libur Natal & Tahun Baru (+20%)",
      },
      status: BookingStatus.WAITING_PAYMENT,
      paymentMethod: PaymentMethod.MANUAL_TRANSFER,
      paymentDeadline: oneHourFromNow,
    },
  });
}

async function main() {
  await seedUsersAndTenant();
  await seedPropertyAndRooms();
  await seedSampleBooking();
  console.log("Seed Prisma v7 untuk F.R-2.1 berhasil dijalankan.");
}

main()
  .catch((error) => {
    console.error("Gagal menjalankan seed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });