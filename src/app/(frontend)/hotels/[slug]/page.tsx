import {
  getPropertyMetadata,
  PropertyPage,
} from "../../_components/PropertyPage";
import { getPropertyParams } from "../../_data/propertyContent";

export function generateStaticParams() {
  return getPropertyParams("hotel");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return getPropertyMetadata(slug, "hotel");
}

export default async function HotelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <PropertyPage slug={slug} propertyType="hotel" />;
}
