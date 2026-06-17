'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const [isPremium, setIsPremium] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const premium = localStorage.getItem('premium');
    if (premium === 'true') {
      setIsPremium(true);
    } else {
      router.push('/');
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      {isPremium ? (
        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <span>⭐ PREMIUM MEMBER</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Welcome to Premium
          </h1>
          <p className="text-gray-600">
            You have unlocked premium features!
          </p>
        </div>
      ) : (
        <p>Redirecting...</p>
      )}
    </div>
  );
}
