const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';

export async function createPayPalOrder(): Promise<string> {
  const res = await fetch(`${BACKEND_URL}/paypal/create-order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount: '10.00' }),
  });
  const data = await res.json();
  return data.id;
}

export async function capturePayPalOrder(
  orderId: string,
): Promise<{ status: string; premium: boolean }> {
  const userId =
    localStorage.getItem('paypal_user_id') || crypto.randomUUID();
  localStorage.setItem('paypal_user_id', userId);

  const res = await fetch(`${BACKEND_URL}/paypal/capture-order/${orderId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId }),
  });
  return res.json();
}
