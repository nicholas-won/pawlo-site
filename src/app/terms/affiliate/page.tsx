import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "../../privacy/privacy.module.css";

export const metadata: Metadata = {
  title: "Affiliate Partner Terms — Pawlo",
  description:
    "The terms governing Pawlo's affiliate partner program: commission tiers, attribution, payouts, disclosure requirements, and prohibited conduct.",
  alternates: {
    canonical: "https://getpawlo.app/terms/affiliate",
  },
};

export default function AffiliateTermsPage() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={`container container--narrow ${styles.content}`}>
          <h1>Affiliate Partner Terms</h1>
          <p className={styles.updated}>Last updated: August 2, 2026</p>

          <section>
            <p>
              These terms govern participation in the Pawlo Affiliate Partner
              Program (the &quot;Program&quot;). They apply between Pawlo
              (&quot;we&quot;, &quot;us&quot;) and you (&quot;Partner&quot;,
              &quot;you&quot;) from the date your application is approved. Your
              use of Pawlo itself remains governed by our{" "}
              <a href="/terms">Terms of Service</a> and{" "}
              <a href="/privacy">Privacy Policy</a>.
            </p>
          </section>

          <section>
            <h2>1. Your Link and Code</h2>
            <p>
              On approval you receive a unique referral link
              (<code>getpawlo.app/r/YOURCODE</code>) and a matching partner code.
              A person you refer is attributed to you either by opening your link
              on their iPhone, or by entering your code manually in the app under
              Settings.
            </p>
            <p>
              Your link and code are personal to you. You may not transfer,
              resell, or sublicense them.
            </p>
          </section>

          <section>
            <h2>2. Commission Tiers</h2>
            <p>
              Your tier is assigned when your application is approved and may be
              changed by written agreement between us.
            </p>
            <ul>
              <li>
                <strong>Standard — 25% of the first payment.</strong> You earn on
                the first paid transaction made by each user you refer.
              </li>
              <li>
                <strong>Ambassador — 30% of the first payment, plus 10% of
                subsequent payments.</strong> Recurring commission applies to
                renewals made within 12 months of the date the user applied your
                code.
              </li>
              <li>
                <strong>Founding Partner — 30% of the first payment, plus 15% of
                subsequent payments.</strong> Recurring commission applies to
                renewals made within 12 months of the date the user applied your
                code. Availability is limited and offered at our discretion.
              </li>
            </ul>
            <p>
              All percentages are of <strong>net revenue</strong>, meaning the
              price the user paid minus the app store platform fee and any
              applicable taxes. Commission is calculated automatically from the
              payment processor&apos;s record of each transaction.
            </p>
            <p>
              &quot;First payment&quot; means the first successful paid
              transaction by a referred user, whether that is a subscription
              payment following a free trial or a one-time purchase. A free
              trial that is cancelled before it converts produces no payment and
              therefore no commission.
            </p>
          </section>

          <section>
            <h2>3. How Attribution Works</h2>
            <ul>
              <li>
                A user must apply your code within <strong>30 days</strong> of
                creating their Pawlo account.
              </li>
              <li>
                Attribution is <strong>first-touch and permanent</strong>: one
                partner per user account, forever. A user already attributed to
                another partner cannot be re-attributed to you.
              </li>
              <li>
                You may not apply your own code to your own account, or to any
                account you control.
              </li>
              <li>
                Users who join an existing household through a household invite
                inherit that household&apos;s subscription and do not generate a
                separate payment. No commission arises from such a user.
              </li>
            </ul>
          </section>

          <section>
            <h2>4. Payouts</h2>
            <ul>
              <li>
                Commissions are recorded as <strong>pending</strong> for 30 days
                after each transaction, matching the app store refund window,
                and then become <strong>approved</strong>.
              </li>
              <li>
                We pay approved commissions <strong>monthly, by the 15th</strong>,
                once your approved balance reaches <strong>$25</strong>. Balances
                below the threshold roll over to the following month.
              </li>
              <li>
                Payment is made via <strong>PayPal or Venmo</strong>, to the
                details you provide. You are responsible for keeping those
                details accurate; we are not liable for payments sent to details
                you supplied incorrectly.
              </li>
              <li>
                All amounts are in <strong>US dollars</strong>. Any currency
                conversion or transfer fees charged by the payment provider are
                your responsibility.
              </li>
              <li>
                <strong>US persons</strong> must provide a completed W-9 before
                the first payout. We will issue a 1099-NEC where annual earnings
                exceed $600.
              </li>
              <li>
                <strong>Non-US persons</strong> must provide a completed W-8BEN
                before the first payout.
              </li>
              <li>
                You are an independent contractor, not an employee, agent, or
                partner of Pawlo. You are solely responsible for your own taxes.
              </li>
            </ul>
          </section>

          <section>
            <h2>5. Refunds and Clawbacks</h2>
            <p>
              If a user you referred receives a refund or successfully disputes a
              charge, the corresponding commission is reversed. Reversals are
              deducted from your next payout, or invoiced back to you if your
              balance is insufficient to cover them.
            </p>
          </section>

          <section>
            <h2>6. Complimentary Access</h2>
            <p>
              Approved partners receive complimentary access to Pawlo for as long
              as they remain in the Program, so that you can demonstrate the app
              to your audience. This access is personal to you, is not
              transferable, and ends if your participation in the Program ends.
            </p>
          </section>

          <section>
            <h2>7. Disclosure Requirements</h2>
            <p>
              You must clearly disclose your affiliate relationship with Pawlo
              wherever you share your link or code, in compliance with the FTC&apos;s
              Endorsement Guides (16 CFR Part 255) and any equivalent rules in
              your jurisdiction. The disclosure must be clear, conspicuous, and
              placed where your audience will see it before acting.
            </p>
            <p>You may use wording such as:</p>
            <blockquote>
              <p>
                &quot;I&apos;m a Pawlo affiliate partner — if you sign up through my
                link, I may earn a commission at no extra cost to you. #ad&quot;
              </p>
            </blockquote>
          </section>

          <section>
            <h2>8. What&apos;s Not Allowed</h2>
            <ul>
              <li>Referring yourself, or accounts you own or control.</li>
              <li>
                Paying for, or otherwise incentivizing, fake installs, bot
                traffic, or reviews.
              </li>
              <li>
                Bidding on &quot;Pawlo&quot; or close misspellings on any paid
                search platform, including Apple Search Ads and Google Ads.
              </li>
              <li>
                Listing your code or link on coupon, deal, or voucher aggregator
                sites.
              </li>
              <li>Promoting Pawlo without disclosing the affiliate relationship.</li>
              <li>
                Representing Pawlo as free, or as providing veterinary advice or
                medical guidance. Pawlo is a care-tracking tool, not a veterinary
                service.
              </li>
              <li>
                Using our name, logo, or brand assets in a way that suggests you
                speak for Pawlo, or in any manner we ask you in writing to stop.
              </li>
              <li>
                Spam, or any promotion that violates the terms of the platform
                you are promoting on.
              </li>
            </ul>
            <p>
              Violating any of the above is grounds for immediate termination and
              forfeiture of commissions that are still pending.
            </p>
          </section>

          <section>
            <h2>9. Term and Termination</h2>
            <p>
              Either party may end this agreement at any time, for any reason,
              with notice. Commissions already <strong>approved</strong> but
              unpaid at termination will still be paid on the normal schedule.
              Commissions still <strong>pending</strong> at the time of a
              termination for cause are forfeited; on a no-fault termination,
              pending commissions mature normally.
            </p>
          </section>

          <section>
            <h2>10. Changes to These Terms</h2>
            <p>
              We may update these terms. Material changes will be communicated to
              active partners by email to the address on your application, and
              take effect 30 days after notice. Changes never apply retroactively
              to commissions already earned: the tier and rate in effect when a
              user applied your code continue to govern that user&apos;s
              transactions.
            </p>
          </section>

          <section>
            <h2>11. Liability</h2>
            <p>
              The Program is provided as-is. To the fullest extent permitted by
              law, our total liability to you in connection with the Program is
              limited to the commissions payable to you in the twelve months
              preceding the claim. Nothing in these terms excludes liability that
              cannot lawfully be excluded.
            </p>
          </section>

          <section>
            <h2>12. Contact</h2>
            <p>
              Questions about the Program or these terms:{" "}
              <a href="mailto:support@getpawlo.app">support@getpawlo.app</a>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
