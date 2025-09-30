"use client";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

function VerifyContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [status, setStatus] = useState("Verifying payment...");

  useEffect(() => {
    const reference = searchParams.get("reference");
    if (!reference) {
      setStatus("Invalid payment reference.");
      return;
    }

    async function verify() {
      try {
        const res = await fetch(`/api/verify?reference=${reference}`);
        const data = await res.json();

        if (data.status === "success") {
          setStatus("✅ Payment successful! Redirecting...");
          setTimeout(() => router.push("/orders"), 2000);
        } else {
          setStatus("❌ Payment failed. Please try again.");
        }
      } catch (err) {
        setStatus("⚠️ Error verifying payment.");
      }
    }

    verify();
  }, [searchParams, router]);

  return (
    <div className="flex items-center justify-center h-screen">
      <h1 className="text-xl font-bold">{status}</h1>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-screen"><h1 className="text-xl font-bold">Loading...</h1></div>}>
      <VerifyContent />
    </Suspense>
  );
}
