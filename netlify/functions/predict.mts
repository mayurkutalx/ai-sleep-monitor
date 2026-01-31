import type { Context, Config } from "@netlify/functions";

export default async (req: Request, context: Context) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" }
    });
  }

  try {
    const data = await req.json();
    const sleepHours = data.sleep_hours || 0;
    const movement = data.movement || 0;

    let result: string;
    if (sleepHours >= 7 && movement < 5) {
      result = "Good Sleep";
    } else {
      result = "Poor Sleep";
    }

    return new Response(JSON.stringify({ sleep_quality: result }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Invalid request body" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }
};

export const config: Config = {
  path: "/api/predict"
};
