import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { createMetadata } from "@/lib/metadata";
import { networkSites } from "@/data/network-sites";
import { persecutionTypes } from "@/data/persecution-types";
import { photoFor } from "@/lib/page-photos";

export const metadata = createMetadata({
  // Was: "Country Expert Witness Network | Persecution Expert UK"
  title: "Country of Origin Expert | UK Asylum Appeals",
  description:
    "What a country of origin expert does in a UK asylum appeal, when you need a country expert report, what to ask, and specialist country experts for each region.",
  path: "/country-experts",
});

export default function CountryExpertsPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Country Experts" }];

  return (
    <>
      <PageJsonLd breadcrumbs={crumbs} />
      <PageShell
        photo={photoFor("/country-experts")}
        // Was: title "Country Expert Witness Network"
        title="Country of Origin Experts for UK Asylum Appeals"
        subtitle="A country of origin expert gives the tribunal independent evidence on conditions in the appellant's home country. This page explains when you need one and where to find the right specialist."
        breadcrumbs={crumbs}
      >
        <h2 className="text-xl font-bold text-[#3c3438]">What a country of origin expert does</h2>
        <p className="mt-4 mb-4 text-[#4a4246] leading-relaxed">
          Country experts are usually academics, researchers, journalists or former officials with long experience of one
          country or region. In an asylum appeal they explain what is happening there and what it means for a person with
          the appellant&apos;s profile. They do not decide whether the appellant is telling the truth. That is for the judge.
        </p>
        <h2 className="mt-10 text-xl font-bold text-[#3c3438]">When you need a country expert report</h2>
        <ul className="mt-4 mb-4 list-disc space-y-2 pl-6 text-[#4a4246] leading-relaxed">
          <li>The refusal says the account is implausible for that region or period</li>
          <li>The Home Office note does not cover the appellant&apos;s ethnic group, party or occupation</li>
          <li>Conditions have changed since the last country guidance case</li>
          <li>The appeal depends on whether a named city would be safe</li>
          <li>A document, custom or local authority needs explaining</li>
        </ul>
        <h2 className="mt-10 text-xl font-bold text-[#3c3438]">Country expert or persecution expert?</h2>
        <p className="mt-4 mb-4 text-[#4a4246] leading-relaxed">
          Choose a country expert if the dispute is about conditions in one place. Choose a persecution expert if it is
          about the Convention ground, the seriousness of the harm or a pattern seen in several countries. Some appeals
          need both, but the 20-page limit in the First-tier Tribunal is a good reason to keep each report to its own
          questions.
        </p>
        <h2 className="mt-10 mb-4 text-xl font-bold text-[#3c3438]">Specialist country experts</h2>
        <p className="mb-4 text-[#4a4246] leading-relaxed">
          persecutionexpert.com is the thematic umbrella site covering Refugee Convention grounds, state protection,
          non-state actor persecution, and internal relocation methodology for UK immigration tribunal proceedings.
          For granular country conditions in FTT and Upper Tribunal cases, instruct a country expert from our network
          below alongside a persecution expert where needed.
        </p>
        <p className="mb-8 text-[#4a4246] leading-relaxed">
          This service and network are intended for United Kingdom asylum and immigration practitioners only. Country
          expert sites linked below also serve UK tribunal instructions. We do not match experts for proceedings outside
          England, Wales, Scotland, and Northern Ireland.
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          {networkSites.map((site) => (
            <article
              key={site.url}
              className="flex min-w-0 flex-col rounded-[8px] border border-[#d7d1d3] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
            >
              <h2 className="text-lg font-bold text-[#3c3438]">{site.name}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4a4246]">{site.description}</p>
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center text-sm font-semibold text-[#5f1b27] hover:underline"
              >
                {site.anchorExamples[0]}
              </a>
            </article>
          ))}
        </div>

        <h2 className="mt-12 text-xl font-bold text-[#3c3438]">Persecution framework on this site</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {persecutionTypes.slice(0, 4).map((p) => (
            <li key={p.slug}>
              <Link href={`/persecution-types/${p.slug}`} className="text-[#5f1b27] hover:underline">
                {p.title}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/persecution-grounds" className="font-semibold text-[#5f1b27] hover:underline">
            Five Refugee Convention persecution grounds
          </Link>
          <Link href="/how-reports-work" className="font-semibold text-[#5f1b27] hover:underline">
            How persecution expert reports work
          </Link>
          <Link href="/how-to-instruct" className="font-semibold text-[#5f1b27] hover:underline">
            How to refer
          </Link>
          <Link href="/contact" className="font-semibold text-[#5f1b27] hover:underline">
            Refer a case
          </Link>
        </div>
      </PageShell>
    </>
  );
}
