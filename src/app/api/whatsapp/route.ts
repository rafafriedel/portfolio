import type { NextRequest } from "next/server";

/**
 * Redirects to a WhatsApp chat without shipping the phone number in the page
 * HTML, the JS bundle or the repository. The number lives only in the
 * WHATSAPP_NUMBER environment variable (digits with country code, e.g. 5547999999999).
 *
 * Note: once the visitor opens the chat, WhatsApp itself shows the number.
 */
const messages = {
  pt: "Olá, Rafael! Vi seu portfólio e gostaria de conversar.",
  en: "Hi Rafael! I saw your portfolio and would like to talk.",
} as const;

export async function GET(request: NextRequest) {
  const number = process.env.WHATSAPP_NUMBER?.replace(/\D/g, "");
  const lang = request.nextUrl.searchParams.get("lang") === "en" ? "en" : "pt";

  if (!number) {
    return Response.redirect(new URL(`/?lang=${lang}#contact`, request.url), 302);
  }

  const target = `https://wa.me/${number}?text=${encodeURIComponent(messages[lang])}`;

  return new Response(null, {
    status: 302,
    headers: {
      Location: target,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
