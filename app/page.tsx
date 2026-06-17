import { PayPalButton } from '@/components/PayPalButton';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Premium Membership
        </h1>
        <p className="text-gray-600 mb-8">
          Unlock exclusive features for just $10
        </p>

        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-xl p-6 mb-8">
          <p className="text-3xl font-bold">$10.00</p>
          <p className="text-sm opacity-90">One-time payment</p>
        </div>

        <ul className="text-left text-gray-600 space-y-3 mb-8">
          <li className="flex items-center gap-2">
            <span>✓</span> Premium badge on your profile
          </li>
          <li className="flex items-center gap-2">
            <span>✓</span> Access to exclusive content
          </li>
          <li className="flex items-center gap-2">
            <span>✓</span> Priority support
          </li>
        </ul>

        <PayPalButton />
      </div>
    </div>
  );
}
