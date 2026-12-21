/**
 * Massachusetts deed excise (G.L. c. 64D): $2.00 per $500 of price, or
 * fraction of $500, plus a 14% surtax, so $2.28 per $500 ($4.56 per
 * $1,000). Barnstable County uses a lower rate and isn't covered here.
 */
export const DEED_EXCISE_PER_500 = 2.28;

export const deedExcise = (price: number) =>
  price > 0
    ? Math.round(Math.ceil(price / 500) * DEED_EXCISE_PER_500 * 100) / 100
    : 0;
