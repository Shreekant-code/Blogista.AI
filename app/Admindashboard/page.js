"use client";

import { useSession } from "next-auth/react";

export default function Admindashboard() {
  const { data: session, status } = useSession();

  
  if (status === "loading") {
    return <p>Loading dashboard...</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">
        Admin Dashboard
      </h1>

      {status === "authenticated" ? (
        <p className="text-lg">
          Welcome, <span className="font-semibold">{session.user.name}</span> 👋
        </p>
      ) : (
        <p>Please login</p>
      )}
    </div>
  );
}
