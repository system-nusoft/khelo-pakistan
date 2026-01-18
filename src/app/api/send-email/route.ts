/* eslint-disable @typescript-eslint/no-explicit-any */

import sendgrid from "@sendgrid/mail";
import { NextResponse } from "next/server";

// Set SendGrid API key
sendgrid.setApiKey(process.env.SENDGRID_API_KEY || "");

// Define allowed CORS origins
const allowedOrigins = ["https://khelo-pakistan.vercel.app", "http://localhost:3000", "https://www.khelopakistan.com"];

// Middleware to handle CORS
function handleCORS(req: Request): Response | undefined {
  const origin = req.headers.get("origin");

  if (origin && !allowedOrigins.includes(origin)) {
    return new Response("CORS Error: This origin is not allowed", {
      status: 403,
    });
  }

  // Set CORS headers for allowed origins
  const headers = new Headers();
  headers.set("Access-Control-Allow-Origin", origin || "");
  headers.set("Access-Control-Allow-Methods", "GET,OPTIONS,PATCH,DELETE,POST,PUT");
  headers.set("Access-Control-Allow-Headers", "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version");

  if (req.method === "OPTIONS") {
    // Respond to preflight requests
    return new Response(null, {
      headers,
    });
  }

  return undefined; // Allow API to proceed if origin is allowed
}

export async function POST(req: Request) {
  // Handle CORS
  const corsResponse = handleCORS(req);
  if (corsResponse) return corsResponse;

  try {
    // Parse the incoming request body
    const body = await req.json();

    // Send email using SendGrid
    await sendgrid.send({
      to: body.to,
      from: body.from,
      subject: body.subject,
      html: body.message,
    });

    // Return success response
    return NextResponse.json(
      { message: "Email Sent Successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    // Handle errors
    return NextResponse.json(
      { error: error.message },
      { status: error.statusCode || 500 }
    );
  }
}
