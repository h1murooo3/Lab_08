import { GetStaticProps } from "next";
import Link from "next/link";

interface AboutProps {
  builtAt: string;
  rendering: "SSG";
}

export default function About({ builtAt, rendering }: AboutProps) {
  return (
    <main className="min-h-screen p-8 max-w-3xl mx-auto">
      <nav className="mb-8 flex gap-4">
        <Link href="/" className="text-blue-600 hover:underline">
          Home
        </Link>
        <Link href="/about-ssr" className="text-zinc-600 hover:text-zinc-900">
          About (SSR)
        </Link>
        <Link href="/dashboard" className="text-zinc-600 hover:text-zinc-900">
          Dashboard
        </Link>
      </nav>
      <h1 className="text-3xl font-bold mb-4">About (SSG)</h1>
      <p className="text-zinc-700 mb-4">
        This page is statically generated at build time. Content is the same for
        every user and is cached until the next build or ISR revalidation.
      </p>
      <p className="text-sm text-zinc-500">
        Rendered with: <strong>{rendering}</strong> · Built at: {builtAt}
      </p>
    </main>
  );
}

export const getStaticProps: GetStaticProps<AboutProps> = async () => {
  return {
    props: {
      builtAt: new Date().toISOString(),
      rendering: "SSG",
    },
    revalidate: 60,
  };
};
