
"use client";

import React from "react";
import { useRequireAuth } from "@/hooks/use-auth";
import { User } from "firebase/auth";

export default function Admin1Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useRequireAuth();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-lg">Loading Admin Dashboard...</div>
      </div>
    );
  }

  // useRequireAuth handles the redirect, but this prevents content flicker
  if (!user) {
    return null;
  }


  return (
    <div className="max-w-6xl mx-auto">
      <header className="mb-8 pb-4 border-b">
        <h1 className="text-3xl font-bold font-headline">Admin Dashboard 1</h1>
        <p className="text-muted-foreground">Content management for ZenFlow (Test Environment).</p>
      </header>
      {children}
    </div>
  );
}
