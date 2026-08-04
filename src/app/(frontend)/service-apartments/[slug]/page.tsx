import {
  getPropertyMetadata,
  PropertyPage,
} from "../../_components/PropertyPage";
import { getPropertyParams } from "../../_data/propertyContent";

export function generateStaticParams() {
  return getPropertyParams("service-apartment");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return getPropertyMetadata(slug, "service-apartment");
}

export default async function ServiceApartmentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <PropertyPage slug={slug} propertyType="service-apartment" />;
}
