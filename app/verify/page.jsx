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
    <Suspense fallback={
        <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
            <div className="relative mb-6">
                <div className='w-16 h-16 rounded-full border-4 border-purple-100 border-t-purple-600 animate-spin'></div>
                <div className='absolute top-2 left-2 w-12 h-12 rounded-full border-4 border-pink-100 border-t-pink-600 animate-spin' style={{animationDirection: 'reverse'}}></div>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">Verifying Payment...</h1>
            <p className="text-slate-500 mt-2">Please wait while we confirm your order</p>
        </div>
    }>
      <VerifyContent />
    </Suspense>
  );
}
