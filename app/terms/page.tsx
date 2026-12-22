import { PageShell } from "@/components/layout/PageShell";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { createMetadata } from "@/lib/metadata";
import { SITE_UK_SCOPE } from "@/lib/constants";

export const metadata = createMetadata({
  title: "Terms of Use | Persecution Expert",
  description:
    "Terms of use for persecutionexpert.com: UK tribunal expert witness matching scope, solicitor responsibilities, fee terms, and limitations for this referral service.",
  path: "/terms",
  noindex: true,
  follow: true,
});

export default function TermsPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Terms" }];

  return (
    <>
      <PageJsonLd breadcrumbs={crumbs} />
      <PageShell title="Terms of Use" breadcrumbs={crumbs}>
        <p className="text-[#4a4246] leading-relaxed">{SITE_UK_SCOPE}</p>
        <p className="mt-4 text-[#4a4246] leading-relaxed">
          Persecution Expert is an expert witness matching service for UK immigration solicitors. We are not a law firm
          and do not provide legal advice. Expert reports instructed through our service operate independently and owe
          their primary duty to the tribunal under section 9 of the First-tier Tribunal Practice Direction of 1 November 2024.
        </p>
        <p className="mt-4 text-[#4a4246] leading-relaxed">
          Fees quoted are indicative and confirmed on instruction. Cancellation terms are agreed between the instructing
          solicitor and the expert at the point of engagement.
        </p>
      </PageShell>
    </>
  );
}
