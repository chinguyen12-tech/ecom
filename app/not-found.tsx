import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-4 text-center">
      <h1 className="[font:var(--t-headline-default-bold)]">404</h1>
      <p className="mt-2 [font:var(--t-body-default-regular)] text-[var(--text-hint)]">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link href="/" className="mt-6 rounded-md bg-[var(--color-primary)] px-6 py-3 [font:var(--t-action-default-bold)] text-white">
        Back to Home
      </Link>
    </main>
  );
}
