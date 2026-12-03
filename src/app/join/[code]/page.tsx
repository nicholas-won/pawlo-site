import type { Metadata } from "next";
import DeepLinkLanding, { normalizeCode } from "@/components/DeepLinkLanding";
import ChartPreview from "@/components/ChartPreview";

export const metadata: Metadata = {
  title: "You've been invited to a Pawlo household",
  description:
    "Someone invited you to share pet care on Pawlo. Get the app and join their household.",
  robots: { index: false, follow: false },
};

/**
 * The path form, `/join/ABC123`.
 *
 * Both this and the query form (`/join?code=ABC123`) are served, because both
 * are out in the wild: the iOS app emitted the path form from its onboarding
 * success screen for several releases before standardising on the query form.
 * Every one of those links previously landed on a 404.
 */
export default async function JoinCodePage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  return <JoinLanding code={normalizeCode(code)} />;
}

export function JoinLanding({ code }: { code?: string }) {
  return (
    <DeepLinkLanding
      eyebrow="Household invite"
      title="You've been invited to share pet care"
      intro="Someone wants you on their Pawlo household's chart. Every task gets a sticker in the color of whoever did it, so nobody has to ask whether the dog's been fed."
      preview={<ChartPreview />}
      code={code}
      codeLabel="Your invite code"
      steps={[
        "Download Pawlo from the App Store.",
        code
          ? `Open it and tap "I have an invite code", then enter ${code}.`
          : 'Open it and tap "I have an invite code".',
        "Sign in. You'll land straight in their household — no setup.",
      ]}
      footnote="Joining is free, and so is everything you need to share care. Nobody in the household has to pay to use Pawlo."
    />
  );
}
