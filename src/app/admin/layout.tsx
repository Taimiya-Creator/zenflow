
"use client";

import React from "react";
import { useRequireAuth } from "@/hooks/use-auth";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useRequireAuth();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div>Loading...</div>
      </div>
    );
  }

  if (!user) {
    // Although useRequireAuth handles the redirect, this prevents any flicker of content
    // for a moment before the redirect occurs.
    return null; 
  }


  return (
    <div className="max-w-6xl mx-auto">
      <header className="mb-8 pb-4 border-b">
        <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
        <p className="text-muted-foreground">Content management for ZenFlow.</p>
      </header>
      {children}
    </div>
  );
}
