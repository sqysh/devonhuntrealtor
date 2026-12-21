/**
 * Paths and labels only, so the client footer can link the guides
 * without bundling their content.
 */
export const BUYING_GUIDE_LINK = {
  path: "/buying-a-home-in-massachusetts",
  label: "Buying guide",
} as const;

export const SELLING_GUIDE_LINK = {
  path: "/selling-a-home-in-massachusetts",
  label: "Selling guide",
} as const;

export const GUIDE_LINKS = [BUYING_GUIDE_LINK, SELLING_GUIDE_LINK];

export const CALCULATOR_LINK = {
  path: "/massachusetts-deed-excise-tax-calculator",
  label: "Seller calculator",
} as const;
