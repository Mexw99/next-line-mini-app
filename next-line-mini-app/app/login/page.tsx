"use client";
import { useLineSession } from "@/lib/use-line-session";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LoginPage() {
  const { login, status } = useLineSession({});
  const router = useRouter();

  useEffect(() => {
    if (status === "loggedIn") {
      router.replace("/profile");
    }
  }, [router, status]);

  return (
    <div className="flex justify-center items-center h-screen">
      <button
        className="bg-[#06C755] text-white px-5 py-2 rounded-full disabled:opacity-50"
        type="button"
        disabled={status !== "loggedOut"}
        onClick={() => login("/profile")}
      >
        Log in with LINE
      </button>
    </div>
  );
}