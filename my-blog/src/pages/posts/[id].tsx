import { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { Post } from "@/types";
import { getAllPosts, getPostById, getAuthorById } from "@/lib/api";

interface PostProps {
  post: Post;
  author: { name: string; bio: string };
}

export default function PostPage({ post, author }: PostProps) {
  return (
    <main className="min-h-screen p-8 max-w-3xl mx-auto">
      <nav className="mb-8">
        <Link href="/" className="text-blue-600 hover:underline">
          ← Back to blog
        </Link>
      </nav>
      <article>
        <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
        <p className="text-zinc-500 mb-4">
          By {author.name} · {post.readTime} min read · {post.date}
        </p>
        <p className="text-zinc-700 leading-relaxed mb-6">{post.content}</p>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-zinc-100 rounded text-sm text-zinc-600"
            >
              #{tag}
            </span>
          ))}
        </div>
      </article>
    </main>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    const posts = await getAllPosts();
    return {
      paths: posts.map((post) => ({ params: { id: post.id } })),
      fallback: "blocking",
    };
  } catch (error) {
    console.error("getStaticPaths failed:", error);
    return { paths: [], fallback: "blocking" };
  }
};

export const getStaticProps: GetStaticProps<PostProps> = async ({ params }) => {
  const id = params?.id as string | undefined;
  if (!id) {
    return { notFound: true };
  }
  try {
    const post = await getPostById(id);
    if (!post) return { notFound: true };
    const authorData = await getAuthorById(post.author);
    const author = authorData
      ? { name: authorData.name, bio: authorData.bio }
      : { name: "Unknown", bio: "" };
    return {
      props: { post, author },
      revalidate: 60,
    };
  } catch (error) {
    console.error("getStaticProps failed for post", id, error);
    return { notFound: true };
  }
};
