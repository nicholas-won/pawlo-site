import type { Metadata } from "next";
import DeepLinkLanding, { normalizeCode } from "@/components/DeepLinkLanding";

export const metadata: Metadata = {
  title: "You've been referred to Pawlo",
  description:
    "Someone shared Pawlo with you — the shared pet care app for couples, families, and roommates. Get the app and start your free trial.",
  // Not a page we want ranking or accruing crawl budget: it exists to catch one
  // visitor arriving from one creator's link.
  robots: { index: false, follow: false },
};

export default async function ReferralPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const partnerCode = normalizeCode(code);

  return (
    <DeepLinkLanding
      eyebrow="Partner referral"
      title="You've been referred to Pawlo"
      intro="Pawlo keeps your whole household on the same page about pet care — who fed the dog, who gave the meds, what's still due today. Start with a 7-day free trial."
      code={partnerCode}
      codeLabel="Your partner code"
      steps={[
        "Download Pawlo from the App Store.",
        "Create your household and add your pets.",
        partnerCode
          ? `Open Settings → "Have a partner code?" and enter ${partnerCode}.`
          : "Open Settings → \"Have a partner code?\" and enter the code your referrer gave you.",
      ]}
      footnote="Already have Pawlo installed? Opening this link on your iPhone will take you straight into the app."
    />
  );
}
