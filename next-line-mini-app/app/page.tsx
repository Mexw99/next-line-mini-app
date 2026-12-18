"use client";

import { useLineSession } from "@/lib/use-line-session";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const { errorMessage, retry, status } = useLineSession({});
  const router = useRouter();

  useEffect(() => {
    if (status === "loggedIn") {
      router.replace("/profile");
    } else if (status === "loggedOut") {
      router.replace("/login");
    }
  }, [router, status]);

  if (status === "error") {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p>Unable to initialize LINE login: {errorMessage}</p>
        <button type="button" onClick={retry}>
          Retry
        </button>
      </main>
    );
  }

  if (status === "unconfigured") {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p>LINE login is not configured.</p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center">
      <p>Checking LINE login...</p>
    </main>
  );
}
