import { GetStaticProps } from "next";
import Link from "next/link";
import { Post } from "@/types";
import { getAllPosts, getAuthorById } from "@/lib/api";

interface PostWithAuthor extends Post {
  authorName: string;
}

interface HomeProps {
  posts: PostWithAuthor[];
}

export default function Home({ posts }: HomeProps) {
  return (
    <main className="min-h-screen p-8 max-w-3xl mx-auto">
      <nav className="mb-8 flex gap-4">
        <Link href="/" className="font-medium text-blue-600">
          Home
        </Link>
        <Link href="/about" className="text-zinc-600 hover:text-zinc-900">
          About
        </Link>
        <Link href="/dashboard" className="text-zinc-600 hover:text-zinc-900">
          Dashboard
        </Link>
      </nav>
      <h1 className="text-3xl font-bold mb-6">My Blog</h1>
      <ul className="space-y-6">
        {posts.map((post) => (
          <li key={post.id} className="border-b border-zinc-200 pb-6">
            <Link href={`/posts/${post.id}`} className="block group">
              <h2 className="text-xl font-semibold group-hover:text-blue-600">
                {post.title}
              </h2>
            </Link>
            <p className="text-zinc-500 text-sm mt-1">
              By {post.authorName} | {post.readTime} min read
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  try {
    const posts = await getAllPosts();
    const postsWithAuthors: PostWithAuthor[] = await Promise.all(
      posts.map(async (post) => {
        const author = await getAuthorById(post.author);
        return {
          ...post,
          authorName: author?.name ?? "Unknown",
        };
      })
    );
    return {
      props: { posts: postsWithAuthors },
      revalidate: 60, // ISR: regenerate every 60 seconds
    };
  } catch (error) {
    console.error("getAllPosts failed:", error);
    return { props: { posts: [] }, revalidate: 60 };
  }
};
