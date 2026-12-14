export const ROUTES = {
  HOME: "/",
  BOOK_INSPECTION: "/book-inspection",
  PROPERTIES: { pathname: "/", hash: "properties" },
  ABOUT: { pathname: "/", hash: "about" },
  INSIGHTS: { pathname: "/", hash: "insights" },
  FAQ: { pathname: "/", hash: "faq" },
  INSPECTION_FORM: { pathname: "/book-inspection", hash: "inspection-form" },
  PLAN_VISIT: { pathname: "/book-inspection", hash: "plan-visit" },
} as const;
