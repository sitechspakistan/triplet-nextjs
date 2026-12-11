import { notFound } from "next/navigation";
import ServicePage from "@/components/service/ServicePage";
import { SERVICE_PAGES } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

// Only the four known services exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(SERVICE_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const page = SERVICE_PAGES[(await params).slug];
  return page ? pageMetadata({ ...page.seo, path: page.path }) : {};
}

export default async function Page({ params }) {
  const page = SERVICE_PAGES[(await params).slug];
  if (!page) notFound();
  return <ServicePage page={page} />;
}
