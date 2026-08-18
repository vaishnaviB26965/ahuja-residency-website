type StructuredDataObject = Record<string, unknown>;

export function StructuredData({
  data,
}: {
  data: StructuredDataObject | StructuredDataObject[];
}) {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
      type="application/ld+json"
    />
  );
}
