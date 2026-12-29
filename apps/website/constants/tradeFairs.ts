import type { ITradeFairPackage, ITradeFairPackageCard } from "@/types/package";

const inclusions = [
  "Return Flights",
  "Hotel Stay",
  "Visa Assistance",
  "Fair Entry",
  "Airport Transfers",
  "Local Guide",
];

const china = (
  slug: string,
  title: string,
  listPrice: number,
  tradeFair: Omit<ITradeFairPackage["tradeFair"], "country" | "region">
): ITradeFairPackageCard => ({
  _id: slug,
  slug,
  title,
  featuredImage: `/images/tradefairs/${slug}.jpg`,
  inclusions,
  price: { listPrice, currency: "INR" },
  tradeFair: {
    ...tradeFair,
    country: "China",
    region: "china" as ITradeFairPackage["tradeFair"]["region"],
  },
  hasPage: false,
});

/**
 * Fairs on sale that have no published package yet, so no page of their own.
 * Once a package with the same slug or fair name is published, it is shown
 * instead. The drafts are in apps/api/data/tradefairs/packages.json: keep dates
 * and prices the same in both.
 */
export const TRADE_FAIRS_WITHOUT_PAGE: ITradeFairPackageCard[] = [
  china(
    "sign-china-dpes-guangzhou",
    "Sign China & DPES Guangzhou 2027",
    118499,
    {
      fairName: "Sign China & DPES Sign Expo China",
      startsOn: "2027-02-21",
      endsOn: "2027-02-27",
      city: "Shenzhen and Guangzhou",
      venue:
        "Shenzhen Convention & Exhibition Center, Futian, and Canton Fair Complex Area B, Guangzhou",
      exhibitorsNote: "800+ and 1,500+ exhibitors expected",
    }
  ),
  china("appp-expo", "APPP EXPO 2027", 119500, {
    fairName: "APPP EXPO",
    startsOn: "2027-03-03",
    endsOn: "2027-03-06",
    city: "Shanghai",
    venue: "NECC Shanghai",
    exhibitorsNote: "1,700+ exhibitors",
  }),
  china("cac-china", "CAC China 2027", 115000, {
    fairName: "CAC China",
    startsOn: "2027-03-24",
    endsOn: "2027-03-26",
    city: "Shanghai",
    venue: "NECC Shanghai",
    exhibitorsNote: "2,300+ exhibitors",
  }),
  china("chinaplas", "Chinaplas 2027", 115000, {
    fairName: "Chinaplas",
    startsOn: "2027-04-13",
    endsOn: "2027-04-16",
    city: "Shenzhen",
    venue: "Shenzhen World Exhibition & Convention Center, Bao'an",
    exhibitorsNote: "4,700+ exhibitors",
  }),
  china("canton-fair", "Canton Fair 2027", 128499, {
    fairName: "Canton Fair",
    startsOn: "2027-04-15",
    endsOn: "2027-04-19",
    city: "Guangzhou",
    venue: "China Import and Export Fair Complex",
    exhibitorsNote: "Around 12,000 exhibitors in Phase 1 (2026)",
  }),
  china("china-glass", "China Glass 2027", 115000, {
    fairName: "China Glass",
    startsOn: "2027-05-24",
    endsOn: "2027-05-27",
    city: "Beijing",
    venue: "China International Exhibition Center, Shunyi",
    exhibitorsNote: "900+ exhibitors",
  }),
  china("rubber-tech-china", "Rubber Tech China 2027", 115000, {
    fairName: "Rubber Tech China",
    startsOn: "2027-09-22",
    endsOn: "2027-09-24",
    city: "Shanghai",
    venue: "Shanghai New International Expo Centre (SNIEC)",
    exhibitorsNote: "1,000+ exhibitors",
  }),
];
