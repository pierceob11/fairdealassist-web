import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nursing Home Research | FairDealAssist",
  description:
    "Guidance on researching and choosing a suitable nursing home in Ireland alongside your Fair Deal application.",
};

export default function NursingHomeResearchPage() {
  return (
    <>
      <section className="bg-[#0F2744] text-white py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#4DB891] font-semibold text-sm uppercase tracking-wider mb-3">
            Guidance
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold mb-5">
            Nursing Home Research
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-2xl">
            Choosing the right nursing home is one of the most important decisions your family
            will make. Here is guidance on what to look for and how to approach the process.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="bg-[#F8FAFC] rounded-2xl p-6 lg:p-8 mb-10 border border-slate-200">
            <h2 className="text-xl font-bold text-[#0F2744] mb-3">Apply Early — Before You Choose</h2>
            <p className="text-slate-600 leading-relaxed">
              It is possible to apply for the Fair Deal scheme before an individual enters a nursing
              home. In many ways this is <strong>preferable</strong> — it gives both the older
              person and/or their carer time to choose the nursing home that best suits their needs,
              and to have Fair Deal approval in place before they need to avail of nursing home care.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-[#0F2744] mb-6">What to Consider When Choosing a Nursing Home</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
            {[
              {
                title: "HIQA Registration",
                desc: "All nursing homes that participate in the Fair Deal scheme must be registered with HIQA (Health Information and Quality Authority). Check HIQA's register and recent inspection reports.",
              },
              {
                title: "Location",
                desc: "Proximity to family is important for regular visits and maintaining social connections. Consider travel time for family members.",
              },
              {
                title: "Level of Care",
                desc: "Ensure the nursing home can meet the specific care needs of the individual — particularly for dementia care, mobility needs, or other medical requirements.",
              },
              {
                title: "Extra Fees",
                desc: "Fair Deal covers the core cost of care, but nursing homes may charge additional fees for services such as hairdressing, therapies, or activities. Clarify these upfront.",
              },
              {
                title: "Waiting Lists",
                desc: "Popular nursing homes may have waiting lists. It is worth contacting several homes early in the process and adding your name to multiple lists.",
              },
              {
                title: "Atmosphere and Staff",
                desc: "Visit the home in person where possible. Speak with staff and residents. Trust your instincts about whether it feels like a caring, respectful environment.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-[#F8FAFC] rounded-xl p-5 border border-slate-200">
                <h3 className="font-bold text-[#0F2744] mb-2 text-sm">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-[#0F2744] mb-4">Useful Resources</h2>
          <div className="space-y-3 mb-10">
            {[
              {
                name: "HIQA Nursing Home Register & Inspections",
                url: "https://www.hiqa.ie/areas-we-work/find-a-centre",
                desc: "Search all registered nursing homes and read inspection reports.",
              },
              {
                name: "HSE Nursing Home Finder",
                url: "https://www2.hse.ie/services/fair-deal-scheme/",
                desc: "Official HSE information about the Fair Deal scheme and nursing home support.",
              },
              {
                name: "Citizens Information — Fair Deal",
                url: "https://www.citizensinformation.ie/en/health/health-services/health-services-for-older-people/fair-deal-scheme/",
                desc: "Plain-language guide to the Fair Deal scheme from Citizens Information.",
              },
            ].map((resource) => (
              <a
                key={resource.name}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 hover:border-[#0D7C5F] transition-colors group"
              >
                <svg className="w-5 h-5 mt-0.5 text-[#0D7C5F] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
                <div>
                  <p className="font-semibold text-[#0F2744] text-sm group-hover:text-[#0D7C5F] transition-colors">{resource.name}</p>
                  <p className="text-slate-500 text-sm mt-0.5">{resource.desc}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="bg-[#0F2744] text-white rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">Need advice on choosing a nursing home?</h2>
            <p className="text-slate-300 mb-6">
              Our Full Service includes tips and advice on finding a suitable nursing home alongside
              the Fair Deal application process.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-[#0D7C5F] hover:bg-[#0f9472] text-white font-semibold rounded-xl transition-colors"
              >
                Get in Touch
              </Link>
              <Link
                href="/#services"
                className="inline-flex items-center justify-center px-6 py-3 bg-white/10 hover:bg-white/15 text-white font-medium rounded-xl transition-colors border border-white/20"
              >
                View Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
