export { siteConfig } from "./site-config";
export { services } from "./services";
export { procedureSteps } from "./procedure-steps";
export { pricing } from "./pricing";
export { testimonials } from "./testimonials";
export { reviewServices } from "./review-services";
export { companies } from "./companies";
export { hotels } from "./hotels";

import { siteConfig } from "./site-config";
import { services } from "./services";
import { procedureSteps } from "./procedure-steps";
import { pricing } from "./pricing";
import { testimonials } from "./testimonials";
import { reviewServices } from "./review-services";
import { companies } from "./companies";
import { hotels } from "./hotels";

export const db = {
  siteConfig,
  services,
  procedureSteps,
  pricing,
  testimonials,
  reviewServices,
  companies,
  hotels,
} as const;
