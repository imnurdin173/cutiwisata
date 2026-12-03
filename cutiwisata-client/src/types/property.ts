export type PropertyStatus = "published" | "draft";

export interface Property {
  id: string;
  name: string;
  category: string;
  location: string;
  unitCount: number;
  pricePerNight: number;
  status: PropertyStatus;
}
