import Image from "next/image";

export function AboutHero() {
  return (
    <section className="relative flex h-[320px] items-center justify-center overflow-hidden">
      <Image
        alt=""
        className="object-cover"
        fill
        priority
        sizes="100vw"
        src="https://ahujaresidences.com/wp-content/uploads/2025/04/Copy-of-3.6-scaled.webp"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/20" />
      <h1 className="font-display relative text-[2rem] font-normal text-white sm:text-[2.25rem]">
        About Us
      </h1>
    </section>
  );
}
