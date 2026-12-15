// Case studies, shown at /work/<slug>. To add one, copy schoox.js, change the
// content and add it to the list below; the page picks it up automatically. Every section except `hero` is optional.
import schoox from "./schoox";

export const CASE_STUDY_LIST = [schoox];

export const CASE_STUDIES = Object.fromEntries(CASE_STUDY_LIST.map((study) => [study.slug, study]));

export const caseStudyPath = (slug) => `/work/${slug}`;
