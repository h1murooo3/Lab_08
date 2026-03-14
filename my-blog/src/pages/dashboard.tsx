import { GetServerSideProps } from "next";
import Link from "next/link";
import {
  User,
  Notification,
  getCurrentUser,
  getUserNotifications,
  getUserAnalytics,
} from "@/lib/api";

interface DashboardProps {
  user: User;
  notifications: Notification[];
  analytics: {
    pageViews: number;
    sessions: number;
    bounceRate: number;
  };
  currentTime: string;
}

export default function Dashboard({
  user,
  notifications,
  analytics,
  currentTime,
}: DashboardProps) {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen p-8 max-w-3xl mx-auto">
      <nav className="mb-8 flex gap-4">
        <Link href="/" className="text-zinc-600 hover:text-zinc-900">
          Home
        </Link>
        <Link href="/about" className="text-zinc-600 hover:text-zinc-900">
          About
        </Link>
        <Link href="/dashboard" className="font-medium text-blue-600">
          Dashboard
        </Link>
      </nav>
      <header className="mb-8 pb-4 border-b border-zinc-200">
        <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
        <p className="text-zinc-500">Role: {user.role}</p>
      </header>
      <section className="mb-8">
        <h2 className="text-lg font-semibold mb-4">Analytics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-zinc-50 rounded">
            <div className="text-2xl font-bold">
              {analytics.pageViews.toLocaleString()}
            </div>
            <div className="text-sm text-zinc-500">Page Views</div>
          </div>
          <div className="p-4 bg-zinc-50 rounded">
            <div className="text-2xl font-bold">
              {analytics.sessions.toLocaleString()}
            </div>
            <div className="text-sm text-zinc-500">Sessions</div>
          </div>
          <div className="p-4 bg-zinc-50 rounded">
            <div className="text-2xl font-bold">
              {analytics.bounceRate.toFixed(1)}%
            </div>
            <div className="text-sm text-zinc-500">Bounce Rate</div>
          </div>
        </div>
      </section>
      <section className="mb-8">
        <h2 className="text-lg font-semibold mb-4">
          Notifications ({unreadCount} unread)
        </h2>
        <ul className="space-y-2">
          {notifications.map((notif) => (
            <li
              key={notif.id}
              className={`p-3 rounded ${
                notif.read ? "bg-zinc-50 text-zinc-600" : "bg-blue-50 text-zinc-900"
              }`}
            >
              <span
                className={`inline-block px-2 py-0.5 rounded text-xs font-medium mr-2 ${
                  notif.type === "success"
                    ? "bg-green-100 text-green-800"
                    : notif.type === "warning"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-blue-100 text-blue-800"
                }`}
              >
                {notif.type}
              </span>
              {notif.message}
            </li>
          ))}
        </ul>
      </section>
      <footer className="text-sm text-zinc-500">
        Last updated: {currentTime}
      </footer>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps<DashboardProps> = async () => {
  try {
    // In a real app: check auth cookie/session, then fetch user-specific data
    const user = getCurrentUser();
    const [notifications, analytics] = await Promise.all([
      getUserNotifications(user.id),
      getUserAnalytics(user.id),
    ]);
    return {
      props: {
        user,
        notifications,
        analytics,
        currentTime: new Date().toISOString(),
      },
    };
  } catch (error) {
    console.error("Dashboard getServerSideProps failed:", error);
    return {
      redirect: { destination: "/", permanent: false },
    };
  }
};
