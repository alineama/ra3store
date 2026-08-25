import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const PAYMOB_API_KEY = Deno.env.get("PAYMOB_API_KEY") ?? "";
const PAYMOB_INTEGRATION_ID = Deno.env.get("PAYMOB_INTEGRATION_ID") ?? "";
const PAYMOB_IFRAME_ID = Deno.env.get("PAYMOB_IFRAME_ID") ?? "";

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    if (!PAYMOB_API_KEY || !PAYMOB_INTEGRATION_ID || !PAYMOB_IFRAME_ID) {
      return new Response(
        JSON.stringify({ error: "Paymob is not configured. Add PAYMOB_API_KEY, PAYMOB_INTEGRATION_ID, and PAYMOB_IFRAME_ID as edge function secrets." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const body = await req.json();
    const { amountCents, currency, orderNumber, customer, items } = body ?? {};

    if (!amountCents || !orderNumber) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: amountCents and orderNumber" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // 1. Authenticate to get an auth token
    const authRes = await fetch("https://accept.paymob.com/api/auth/tokens", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ api_key: PAYMOB_API_KEY }),
    });
    if (!authRes.ok) {
      const errText = await authRes.text();
      return new Response(
        JSON.stringify({ error: `Paymob auth failed: ${errText}` }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    const authData = await authRes.json();
    const token = authData.token;

    // 2. Create an order on Paymob
    const orderRes = await fetch("https://accept.paymob.com/api/ecommerce/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        auth_token: token,
        delivery_needed: "false",
        amount_cents: amountCents,
        currency: currency || "EGP",
        merchant_order_id: orderNumber,
        items: Array.isArray(items) && items.length > 0
          ? items.map((it: any) => ({
              name: it.name,
              amount_cents: Math.round(it.price * 100) * (it.quantity || 1),
              description: it.name,
              quantity: it.quantity || 1,
            }))
          : [],
      }),
    });
    if (!orderRes.ok) {
      const errText = await orderRes.text();
      return new Response(
        JSON.stringify({ error: `Paymob order creation failed: ${errText}` }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    const orderData = await orderRes.json();
    const paymobOrderId = orderData.id;

    // 3. Request a payment key
    const billingData = {
      apartment: "NA",
      email: customer?.email || "customer@ra3wear.com",
      floor: "NA",
      first_name: (customer?.fullName || "Customer").split(" ")[0],
      last_name: (customer?.fullName || "Customer").split(" ").slice(1).join(" ") || "Customer",
      street: customer?.street || "NA",
      building: customer?.building || "NA",
      phone_number: customer?.phone || "0000",
      postal_code: "00000",
      city: customer?.city || "Cairo",
      country: "EG",
      state: customer?.governorate || "Cairo",
    };

    const paymentKeyRes = await fetch("https://accept.paymob.com/api/acceptance/payment_keys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        auth_token: token,
        amount_cents: amountCents,
        currency: currency || "EGP",
        integration_id: Number(PAYMOB_INTEGRATION_ID),
        order_id: paymobOrderId,
        billing_data: billingData,
        lock_order_when_paid: false,
      }),
    });
    if (!paymentKeyRes.ok) {
      const errText = await paymentKeyRes.text();
      return new Response(
        JSON.stringify({ error: `Paymob payment key failed: ${errText}` }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    const paymentKeyData = await paymentKeyRes.json();
    const paymentKey = paymentKeyData.token;

    // 4. Build the redirect URL to the iframe
    const redirectUrl = `https://accept.paymob.com/api/acceptance/iframes/${PAYMOB_IFRAME_ID}?payment_token=${paymentKey}`;

    return new Response(
      JSON.stringify({ redirectUrl, paymobOrderId }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
