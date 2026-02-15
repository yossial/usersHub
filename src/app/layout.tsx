import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "UserHub",
  description: "User management dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <aside className="w-52 bg-gray-900 text-white flex flex-col">
            <div className="p-4 border-b border-gray-700">
              <h1 className="text-lg font-bold">UserHub</h1>
            </div>
            <nav className="p-3 space-y-1">
              <NavLink href="/dashboard">Dashboard</NavLink>
              <NavLink href="/users">Users</NavLink>
            </nav>
          </aside>

          {/* Main content */}
          <main className="flex-1 p-6">{children}</main>
        </div>
      </body>
    </html>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="block px-3 py-2 rounded text-sm text-gray-300 hover:bg-gray-800 hover:text-white"
    >
      {children}
    </Link>
  );
}
