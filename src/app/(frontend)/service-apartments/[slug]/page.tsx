import {
  getPropertyMetadata,
  PropertyPage,
} from "../../_components/PropertyPage";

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
