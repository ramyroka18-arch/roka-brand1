import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { uid, title, body, data } = await req.json();

    if (!uid || !title || !body) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // FCM server key (set as secret in Supabase)
    const serverKey = Deno.env.get("FCM_SERVER_KEY");

    if (!serverKey) {
      console.log("[Push] Notification not sent (FCM not configured):", { uid, title });
      return new Response(JSON.stringify({ success: true, simulated: true, message: "FCM not configured — notification logged" }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Fetch the user's FCM token from Firestore via Supabase
    // In production, this would query the fcm_tokens collection
    // For now, we use the legacy FCM HTTP API
    const fcmMessage = {
      to: `/topics/user_${uid}`,
      notification: { title, body },
      data: data || {},
      android: { priority: "high" },
      apns: { payload: { aps: { sound: "default" } } },
    };

    const response = await fetch("https://fcm.googleapis.com/fcm/send", {
      method: "POST",
      headers: {
        "Authorization": `key=${serverKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(fcmMessage),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("[Push] FCM error:", error);
      return new Response(JSON.stringify({ success: false, error }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const result = await response.json();
    return new Response(JSON.stringify({ success: true, result }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("[Push] Error:", err);
    return new Response(JSON.stringify({ success: false, error: "Internal error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
