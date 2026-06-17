'use client';

import { PayPalButtons } from '@paypal/react-paypal-js';
import { useRouter } from 'next/navigation';
import { createPayPalOrder, capturePayPalOrder } from '@/lib/api';

export function PayPalButton() {
  const router = useRouter();

  return (
    <PayPalButtons
      createOrder={async () => {
        const orderId = await createPayPalOrder();
        return orderId;
      }}
      onApprove={async (data) => {
        const result = await capturePayPalOrder(data.orderID);
        if (result.premium) {
          localStorage.setItem('premium', 'true');
          router.push('/dashboard');
        }
      }}
      onError={(err) => {
        console.error('PayPal error:', err);
      }}
    />
  );
}
