import Image from "next/image";
import { isGoogleMapsEmbedUrl, validateGoogleMapsUrl } from "@/cms/google-maps-url";

export function LocationBand({
  id,
  image,
  title,
}: {
  id: string;
  image: string;
  title: string;
}) {
  return (
    <section
      aria-labelledby={id}
      className="location-band relative isolate flex h-[1098px] items-center overflow-hidden px-5 text-center text-white sm:h-[698px] sm:px-10 nav:h-[689px]"
    >
      <Image alt="" className="-z-20 object-cover" fill sizes="100vw" src={image} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/55" />
      <div className="content-scroll-reveal mx-auto max-w-[900px]">
        <h2
          className="font-display text-[1.875rem] leading-none font-normal sm:text-[2.5rem]"
          id={id}
        >
          {title}
        </h2>
      </div>
    </section>
  );
}

export function LocationMapPanel({
  linkLabel,
  mapEmbedUrl,
  mapHref,
  title,
}: {
  linkLabel: string;
  mapEmbedUrl?: string | null;
  mapHref: string;
  title: string;
}) {
  return (
    <section
      aria-labelledby="location-map-title"
      className="location-map-panel flex h-[736px] items-center bg-panel-blue px-5 py-[60px] sm:h-[730px] sm:px-10 nav:h-[420px] nav:px-[50px]"
    >
      <div className="mx-auto grid w-full max-w-[1340px] gap-10 nav:grid-cols-[1fr_524px] nav:items-center">
        <div>
          <h2
            className="font-display text-brand text-[1.64rem] leading-[1.65] font-normal"
            id="location-map-title"
          >
            {title}
          </h2>
        </div>
        {mapEmbedUrl && validateGoogleMapsUrl(mapEmbedUrl) === true && isGoogleMapsEmbedUrl(mapEmbedUrl) ? (
          <div className="location-map-embed">
            <iframe allowFullScreen className="h-[260px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={mapEmbedUrl} title={linkLabel} />
            <a className="flex min-h-10 items-center justify-center text-center text-brand underline" href={mapHref} rel="noreferrer" target="_blank">{linkLabel}</a>
          </div>
        ) : <a
          className="font-display text-brand flex h-[300px] w-full items-center justify-center bg-white/55 px-8 text-center text-xl transition-colors hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          href={mapHref}
          rel="noreferrer"
          target="_blank"
        >
          {linkLabel}
        </a>}
      </div>
    </section>
  );
}
