import { Polar } from "@polar-sh/sdk";

export function getPolar() {
  const accessToken = process.env.POLAR_ACCESS_TOKEN;
  if (!accessToken) return null;
  return new Polar({
    accessToken,
    server: process.env.POLAR_SERVER === "sandbox" ? "sandbox" : "production",
  });
}

export const POLAR_PRODUCTS = {
  solo: process.env.POLAR_PRODUCT_SOLO_ID || "",
  agency: process.env.POLAR_PRODUCT_AGENCY_ID || "",
};
