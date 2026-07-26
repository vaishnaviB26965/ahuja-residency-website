export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section
        className="w-full max-w-2xl rounded-3xl border border-black/10 bg-white p-8 shadow-sm sm:p-12"
        aria-labelledby="page-title"
      >
        <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-black/60 uppercase">
          Ahuja Residences
        </p>
        <h1
          id="page-title"
          className="max-w-xl text-4xl leading-tight font-semibold tracking-tight sm:text-5xl"
        >
          A new guest experience is in development.
        </h1>
        <p className="mt-6 max-w-lg text-base leading-7 text-black/65 sm:text-lg">
          We are building a faster, more accessible way to discover Ahuja
          Residences and book directly.
        </p>
      </section>
    </main>
  );
}
