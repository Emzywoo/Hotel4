import { initializeTestCheckout } from "@/lib/paystack-demo";

export async function POST(request: Request) {
  const input: unknown = await request.json().catch(() => null);
  try {
    const checkout = await initializeTestCheckout(request.headers.get("origin"), input);
    if (checkout?.status === 200) return Response.json({ url: checkout.url });
    if (checkout?.status === 400) return Response.json({ error: "Invalid stay or payment method." }, { status: 400 });
    return Response.json({ error: "Test checkout is unavailable for this origin." }, { status: 403 });
  } catch {
    return Response.json({ error: "Test checkout is temporarily unavailable." }, { status: 502 });
  }
}
