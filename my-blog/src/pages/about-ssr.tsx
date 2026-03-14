import { GetServerSideProps } from "next";
import Link from "next/link";

interface AboutSSRProps {
  fetchedAt: string;
  rendering: "SSR";
}

export default function AboutSSR({ fetchedAt, rendering }: AboutSSRProps) {
  return (
    <main className="min-h-screen p-8 max-w-3xl mx-auto">
      <nav className="mb-8 flex gap-4">
        <Link href="/" className="text-zinc-600 hover:text-zinc-900">
          Home
        </Link>
        <Link href="/about" className="text-zinc-600 hover:text-zinc-900">
          About (SSG)
        </Link>
        <Link href="/dashboard" className="text-zinc-600 hover:text-zinc-900">
          Dashboard
        </Link>
      </nav>
      <h1 className="text-3xl font-bold mb-4">About (SSR)</h1>
      <p className="text-zinc-700 mb-4">
        This page is rendered on the server on every request. The timestamp
        below updates each time you load the page.
      </p>
      <p className="text-sm text-zinc-500">
        Rendered with: <strong>{rendering}</strong> · Fetched at: {fetchedAt}
      </p>
    </main>
  );
}

export const getServerSideProps: GetServerSideProps<AboutSSRProps> = async () => {
  return {
    props: {
      fetchedAt: new Date().toISOString(),
      rendering: "SSR",
    },
  };
};
