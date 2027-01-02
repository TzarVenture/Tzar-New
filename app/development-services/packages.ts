import type { PricingPackage } from "@/legacy-src/pages/WebsiteDevelopmentPage";

/* The three extra cards under "Packages and pricing" on this page.
   Prices are minimums ("Starting at"); change the `price` line to update one.
   `price: null` shows "Get a quote" instead.
   `timeline` is optional, e.g. "6 - 8 weeks".
   Contents are a first draft: confirm them before running ads. */
export const EXTRA_PACKAGES: PricingPackage[] = [
  {
    id: "app",
    name: "App development",
    fit: "Flutter or React Native, for Android and iPhone.",
    price: "₹3,00,000",
    startingPrice: true,
    mark: "Flutter",
    primaryFeatures: [
      "Android and iPhone from one codebase",
      "Login and customer accounts",
      "Push notifications",
      "1 year of free support",
    ],
    additionalFeatures: [],
  },
  {
    id: "crm",
    name: "Custom CRM",
    fit: "For sales teams who lose track of leads.",
    price: "₹2,50,000",
    startingPrice: true,
    mark: "React",
    primaryFeatures: [
      "Sales pipeline and follow-ups",
      "Leads from your website and Meta forms",
      "Dashboard and reports",
      "1 year of free support",
    ],
    additionalFeatures: [],
  },
  {
    id: "erp",
    name: "Custom ERP",
    fit: "For running sales and accounts in one place.",
    price: "₹3,00,000",
    startingPrice: true,
    mark: "Node.js",
    primaryFeatures: [
      "Invoices, ledger and payments",
      "GST reports",
      "Separate access for each team",
      "1 year of free support",
    ],
    additionalFeatures: [],
  },
];

/** Which service to preselect in the form when someone picks a package. */
export const PACKAGE_SERVICE: Record<string, string> = {
  wordpress: "WordPress & WooCommerce",
  nextjs: "React / Next.js development",
  shopify: "Shopify store",
  app: "App development",
  crm: "CRM",
  erp: "ERP",
};
