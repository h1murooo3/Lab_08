import { Post, Author } from "@/types";

const authors: Author[] = [
  { id: "1", name: "John Doe", bio: "Tech writer", avatar: "/avatars/john.jpg" },
  { id: "2", name: "Jane Smith", bio: "React expert", avatar: "/avatars/jane.jpg" },
];

const posts: Post[] = [
  {
    id: "1",
    title: "Getting Started with Next.js",
    content:
      "Next.js is a React framework that enables server-side rendering and static site generation. It simplifies building production-ready applications with features like file-based routing, API routes, and automatic code splitting.",
    author: "1",
    date: "2026-03-01",
    tags: ["nextjs", "react"],
    readTime: 5,
  },
  {
    id: "2",
    title: "Understanding SSR and SSG",
    content:
      "Server-Side Rendering (SSR) runs on every request for fresh data. Static Site Generation (SSG) pre-renders at build time for the fastest load. Choose based on your content type and freshness needs.",
    author: "2",
    date: "2026-03-02",
    tags: ["ssr", "ssg", "nextjs"],
    readTime: 7,
  },
  {
    id: "3",
    title: "React Server Components",
    content:
      "React Server Components allow you to render components on the server, reducing client bundle size and improving performance. They work seamlessly with the Next.js App Router.",
    author: "1",
    date: "2026-03-03",
    tags: ["react", "rsc"],
    readTime: 6,
  },
];

export async function getAllPosts(): Promise<Post[]> {
  return posts;
}

export async function getPostById(id: string): Promise<Post | undefined> {
  return posts.find((p) => p.id === id);
}

export async function getAuthorById(id: string): Promise<Author | undefined> {
  return authors.find((a) => a.id === id);
}

// --- Lab 8.2: User dashboard types and functions ---

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: "admin" | "user";
}

export interface Notification {
  id: string;
  type: "info" | "warning" | "success";
  message: string;
  read: boolean;
  createdAt: string;
}

export function getCurrentUser(): User {
  return {
    id: "user-123",
    name: "Demo User",
    email: "demo@example.com",
    avatar: "/avatars/demo.jpg",
    role: "user",
  };
}

export async function getUserNotifications(
  _userId: string
): Promise<Notification[]> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return [
    {
      id: "1",
      type: "info",
      message: "Welcome to the dashboard!",
      read: false,
      createdAt: "2026-03-01",
    },
    {
      id: "2",
      type: "success",
      message: "Your profile was updated",
      read: true,
      createdAt: "2026-02-28",
    },
  ];
}

export async function getUserAnalytics(_userId: string) {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return {
    pageViews: Math.floor(Math.random() * 10000),
    sessions: Math.floor(Math.random() * 1000),
    bounceRate: Math.random() * 100,
  };
}
