export default function Home() {
  return (
    <main
      className="flex min-h-screen items-center justify-center px-6 py-16"
      id="main-content"
    >
      <section
        className="border-rule bg-surface w-full max-w-2xl rounded-3xl border p-8 shadow-sm sm:p-12"
        aria-labelledby="page-title"
      >
        <p className="text-brand mb-4 text-sm font-semibold tracking-[0.2em] uppercase">
          Ahuja Residences
        </p>
        <h1
          id="page-title"
          className="font-display text-brand max-w-xl text-4xl leading-tight font-normal tracking-tight sm:text-5xl"
        >
          A new guest experience is in development.
        </h1>
        <p className="text-muted mt-6 max-w-lg text-base leading-7 sm:text-lg">
          We are building a faster, more accessible way to discover Ahuja
          Residences and book directly.
        </p>
      </section>
    </main>
  );
}
