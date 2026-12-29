export const PackageConstants = {
  Currency: {
    INR: "INR",
    USD: "USD",
    EUR: "EUR",
    AED: "AED",
  } as const,
};

export type ECurrency =
  (typeof PackageConstants.Currency)[keyof typeof PackageConstants.Currency];
