import type { Metadata } from "next";
import { normalizeCode } from "@/components/DeepLinkLanding";
import { JoinLanding } from "./[code]/page";

export const metadata: Metadata = {
  title: "You've been invited to a Pawlo household",
  description:
    "Someone invited you to share pet care on Pawlo. Get the app and join their household.",
  robots: { index: false, follow: false },
};

/**
 * The query form, `/join?code=ABC123` — what the iOS app builds today via
 * `Config.inviteURL(code:)`, and the only shape the associated-domains file has
 * ever matched. It 404'd on the web, so anyone without the app installed hit a
 * dead end.
 */
export default async function JoinPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string | string[] }>;
}) {
  const { code } = await searchParams;
  const raw = Array.isArray(code) ? code[0] : code;
  return <JoinLanding code={normalizeCode(raw)} />;
}
