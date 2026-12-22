import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { JsonLd } from "@/components/ui/JsonLd";
import { createMetadata } from "@/lib/metadata";
import { articleSchema } from "@/lib/schema";
import { photoFor } from "@/lib/page-photos";

const PAGE_DESCRIPTION =
  "How persecution expert reports work: expert duties, report structure, going beyond the CPIN, Legal Aid compatibility, and timeline from instruction to report for UK immigration tribunals.";

export const metadata = createMetadata({
  // Was: "How Persecution Expert Reports Work | Standards, Structure & Process"
  title: "Expert Evidence in Immigration Law: How Reports Work",
  description: PAGE_DESCRIPTION,
  path: "/how-reports-work",
});

export default function HowReportsWorkPage() {
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "How Reports Work" },
  ];

  return (
    <>
      <PageJsonLd breadcrumbs={crumbs} />
      <JsonLd
        data={articleSchema({
          headline: "How Persecution Expert Reports Work: Standards, Structure and Process",
          description: PAGE_DESCRIPTION,
          path: "/how-reports-work",
        })}
      />
      <PageShell
        photo={photoFor("/how-reports-work")}
        title="How Persecution Expert Reports Work: Standards, Structure and Process"
        subtitle="Expert duties, report contents, CPIN analysis, Legal Aid compatibility, and the instruction timeline for UK immigration tribunals."
        breadcrumbs={crumbs}
      >
        <h2 className="text-2xl font-bold text-[#3c3438]">The Expert&apos;s Duties</h2>
        <p className="mt-4 mb-4 text-[#4a4246] leading-relaxed">
          Expert witnesses in immigration proceedings are required to maintain impartiality. Their evidence is intended to
          assist the tribunal in reaching a fair and informed decision. Responsibilities include providing opinion on risk
          assessment and country conditions, and preparing reports that follow
          the First-tier Tribunal Practice Direction of 1 November 2024 and the Adam Pipe October 2025 guide.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-[#3c3438]">Expert Evidence Rules in Immigration Law</h2>
        <p className="mt-4 mb-4 text-[#4a4246] leading-relaxed">
          Section 9 of that{" "}
          <a
            href="https://www.judiciary.uk/guidance-and-resources/practice-direction-of-the-immigration-and-asylum-chamber-of-the-first-tier-tribunal/"
            rel="noopener"
            className="text-[#5f1b27] hover:underline"
          >
            Practice Direction
          </a>{" "}
          sets the requirements for expert evidence in First-tier Tribunal appeals. The main points for solicitors are:
        </p>
        <ul className="mb-4 list-disc space-y-3 pl-6 text-[#4a4246] leading-relaxed">
          <li>The report must not exceed 20 pages, unless the tribunal allows a longer one on a written application</li>
          <li>It must be addressed to the tribunal, not to the party paying for it</li>
          <li>The letter of instruction must be attached, and must include the disputed issues as then understood</li>
          <li>The expert must confirm what material they were given, and list the sources they relied on</li>
          <li>Where opinion differs, the report must summarise the range and give reasons for the expert&apos;s own view</li>
          <li>It must end with the prescribed statement of truth and a statement that the expert understands their duty</li>
        </ul>
        <p className="mb-4 text-[#4a4246] leading-relaxed">
          Background country information has its own section and its own limit: a country information schedule of no more
          than 12 pages. Country guidance cases come first. Other material is needed only where there is no relevant
          guidance, or where a party says the tribunal should depart from it.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-[#3c3438]">What a Persecution Report Contains</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-6 text-[#4a4246] leading-relaxed">
          <li>Expert&apos;s qualifications and methodology</li>
          <li>Sources used (CPINs, UNHCR reports, NGO reports, field research, tribunal decisions)</li>
          <li>Country conditions relevant to the specific profile</li>
          <li>Persecution risk analysis (Convention ground, actors, state protection)</li>
          <li>Internal relocation analysis</li>
          <li>Expert&apos;s opinion</li>
          <li>Statement of truth</li>
        </ol>

        <h2 className="mt-10 text-2xl font-bold text-[#3c3438]">Going Beyond the CPIN</h2>
        <p className="mt-4 mb-4 text-[#4a4246] leading-relaxed">
          In many cases solicitors and advocates instruct an expert witness to provide specialist evidence. Experts research
          issues such as political instability, human rights abuses, discrimination, or specific targeting of a group.
        </p>
        <p className="mb-4 text-[#4a4246] leading-relaxed">
          The expert&apos;s role is not to reproduce the CPIN but to provide independent analysis that may go beyond it,
          particularly where: the CPIN does not address the specific profile; country conditions have changed since the
          CPIN was published; or the individual facts require analysis the CPIN cannot provide.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-[#3c3438]">Legal Aid Compatibility</h2>
        <p className="mt-4 mb-4 text-[#4a4246] leading-relaxed">
          Persecution expert reports are commonly instructed under Legal Aid. Solicitors should obtain LAA prior authority
          before the expert begins work. Indicative fees are available on request for prior authority applications. See our{" "}
          <Link href="/how-to-instruct" className="text-[#5f1b27] hover:underline">
            how to instruct
          </Link>{" "}
          for Legal Aid rates and privately funded options.
        </p>
        <p className="mb-4 text-[#4a4246] leading-relaxed">
          Scottish cases are funded differently, through the Scottish Legal Aid Board. See{" "}
          <a href="https://slabcountryexpert.com/scottish-legal-aid-expert-reports/" className="text-[#5f1b27] hover:underline">
            Scottish legal aid funding for expert reports
          </a>
          .
        </p>

        <h2 className="mt-10 text-2xl font-bold text-[#3c3438]">Timeline from Instruction to Report</h2>
        <p className="mt-4 mb-4 text-[#4a4246] leading-relaxed">
          Standard persecution expert reports typically take 2 to 3 weeks from receipt of the letter of instruction and
          relevant documents. The timeline includes: initial case review and scoping (1 to 2 business days), research and
          analysis (1 to 2 weeks), report drafting and quality review (3 to 5 business days), and delivery to the
          instructing solicitor.
        </p>
        <p className="text-[#4a4246] leading-relaxed">
          Urgent instructions are available for imminent tribunal hearings subject to expert availability. For the full
          instruction process, see{" "}
          <Link href="/how-to-instruct" className="text-[#5f1b27] hover:underline">
            how to instruct a persecution expert
          </Link>
          .
        </p>
      </PageShell>
    </>
  );
}
