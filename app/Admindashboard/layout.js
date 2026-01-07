"use client";



import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  Menu,
  X,
  LayoutDashboard,
  PlusSquare,
  LogOut,
 FileText 
} from "lucide-react";

export default function AdminLayout({ children }) {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  if (status === "loading") {
    return <p className="p-4">Loading...</p>;

  }


  const navItemsAdmin = [
    {
      name: "Dashboard",
      href: "/Admindashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Create",
      href: "/Admindashboard/create",
      icon: PlusSquare,
    },
   {
  name: "My Blogs",
  href: "/Admindashboard/myblogs",
  icon: FileText
}
  ];

  return (
    <div className="min-h-screen bg-gray-100">

      {/* ================= HEADER ================= */}
      <header className="fixed top-0 left-0 right-0 z-50 h-14 bg-gradient-to-r from-gray-900 to-gray-800 text-white flex items-center justify-between px-5 shadow-md">
        <div className="flex items-center gap-3">
          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(true)}
            className={`
              md:hidden p-2 rounded-lg
              transition-all duration-300
              ${open ? "rotate-90 scale-110 bg-indigo-600/20" : "hover:bg-white/10"}
            `}
          >
            <Menu
              size={22}
              className={`transition-transform duration-300 ${
                open ? "text-indigo-400" : ""
              }`}
            />
          </button>

          <p className="font-medium tracking-wide">
            Welcome,{" "}
            <span className="font-semibold text-indigo-400">
              {session?.user?.name}
            </span>{" "}
            👋
          </p>
        </div>

        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex items-center gap-2 text-red-400 hover:text-red-300 transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </header>

      {/* ================= BODY ================= */}
      <div className="flex pt-14">

        {/* ================= DESKTOP SIDEBAR ================= */}
        <aside className="hidden md:block fixed top-14 left-0 h-[calc(100vh-3.5rem)] w-60 bg-gray-900 text-gray-200 z-40 shadow-lg">
          {/* Brand */}
          <div className="px-4 py-4 border-b border-gray-800">
            <h2 className="text-lg font-bold text-indigo-400 tracking-wide">
              Admin Panel
            </h2>
          </div>

          {/* Nav */}
          <nav className="p-3">
            <ul className="space-y-1">
              {navItemsAdmin.map((item) => {
                const Icon = item.icon;

             
                const isActive =
                  item.href === "/Admindashboard"
                    ? pathname === item.href
                    : pathname === item.href ||
                      pathname.startsWith(item.href + "/");

                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`
                        flex items-center gap-3 px-3 py-2 rounded-lg
                        transition-all duration-200
                        ${
                          isActive
                            ? "bg-indigo-600/20 text-indigo-300 border-l-4 border-indigo-500"
                            : "hover:bg-white/5 text-gray-300"
                        }
                      `}
                    >
                      <Icon size={18} />
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* ================= MOBILE SIDEBAR ================= */}
        {open && (
          <>
            {/* Overlay */}
            <div
              className="fixed inset-0 bg-black/60 z-40 md:hidden"
              onClick={() => setOpen(false)}
            />

           
            <aside
              className={`
                fixed top-0 left-0 z-50 h-full w-60
                bg-gray-900 text-gray-200 md:hidden shadow-xl
                transform transition-transform duration-300
                ${open ? "translate-x-0" : "-translate-x-full"}
              `}
            >
              <div className="flex items-center justify-between px-4 h-14 border-b border-gray-800">
                <span className="font-bold text-indigo-400">
                  Admin Panel
                </span>
                <button
                  onClick={() => setOpen(false)}
                  className="p-1 rounded-md hover:bg-white/10 transition-all hover:rotate-90"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="p-3">
                <ul className="space-y-1">
                  {navItemsAdmin.map((item) => {
                    const Icon = item.icon;

                    const isActive =
                      item.href === "/Admindashboard"
                        ? pathname === item.href
                        : pathname === item.href ||
                          pathname.startsWith(item.href + "/");

                    return (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className={`
                            flex items-center gap-3 px-3 py-2 rounded-lg
                            transition-all duration-200
                            ${
                              isActive
                                ? "bg-indigo-600/20 text-indigo-300 border-l-4 border-indigo-500"
                                : "hover:bg-white/5 text-gray-300"
                            }
                          `}
                        >
                          <Icon size={18} />
                          {item.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </aside>
          </>
        )}

        <main className="flex-1 md:ml-60 p-6">
          {children}
        </main>

      </div>
    </div>
  );
}
