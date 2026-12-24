/**
 * Recent sales, by town and home type only: past clients' street addresses
 * stay off the site. Details are from Devon's Zillow profile and his own
 * list (2026-12-23). His Framingham and Natick sales are left out because
 * he no longer looks for work that far from the North Shore.
 */
export type Sale = {
  town: string;
  home: string;
  /** Which side Devon represented. */
  side: "Buyer" | "Seller";
  year: number;
};

/** Newest first. */
export const SALES: Sale[] = [
  { town: "Stoneham", home: "3-bed condo", side: "Buyer", year: 2025 },
  { town: "Chelsea", home: "2-bed condo", side: "Seller", year: 2025 },
  { town: "Winthrop", home: "3-bed single-family", side: "Buyer", year: 2025 },
  { town: "Lynn", home: "Multi-family", side: "Seller", year: 2024 },
  { town: "Foxboro", home: "Home", side: "Buyer", year: 2024 },
  { town: "Salem", home: "Condo, first-time buyer", side: "Buyer", year: 2022 },
];

/** Other towns Devon has closed in, without details. */
export const ALSO_CLOSED_IN = [
  "Swampscott",
  "Melrose",
  "Lunenburg",
  "Fitchburg",
];
