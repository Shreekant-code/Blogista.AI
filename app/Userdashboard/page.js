"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export default function UserSidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/userdashboard" },
    { name: "Profile", href: "/userdashboard/profile" },
    { name: "Settings", href: "/userdashboard/settings" },
  ];

  return (
    <main className="flex relative min-h-screen bg-gray-100">
      <aside className="w-[250px] fixed h-screen bg-gray-200 p-4 flex flex-col justify-between">

        {/* NAVIGATION */}
        <nav>
          <ul className="space-y-6 text-lg font-medium">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block px-3 py-2 rounded-lg transition ${
                    pathname === item.href
                      ? "bg-gray-800 text-white"
                      : "text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* LOGOUT */}
        <button
          onClick={() =>
            signOut({
              callbackUrl: "/login", 
            })
          }
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-red-600 hover:bg-red-100 transition"
        >
          <LogOut size={18} />
          Logout
        </button>

      </aside>
    </main>
  );
}
