import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About the Fair Deal Scheme | FairDealAssist",
  description:
    "A full guide to Ireland's Fair Deal (Nursing Home Support Scheme) — how it works, what it costs, the three stages, and the Nursing Home Loan explained.",
};

export default function AboutFairDealPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0F2744] text-white py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#4DB891] font-semibold text-sm uppercase tracking-wider mb-3">
            Understanding the Scheme
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold mb-5 leading-tight">
            About the Fair Deal Scheme
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-2xl">
            A comprehensive guide to Ireland&apos;s Nursing Home Support Scheme — how it works,
            how much you pay, and how to apply.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate max-w-none">

            <div className="bg-[#F8FAFC] rounded-2xl p-6 lg:p-8 mb-10 border border-slate-200">
              <h2 className="text-2xl font-bold text-[#0F2744] mt-0 mb-3">
                What exactly is Ireland&apos;s &ldquo;Fair Deal&rdquo; scheme?
              </h2>
              <p className="text-slate-600 leading-relaxed mb-0">
                Fair Deal is the name given to the State&apos;s Nursing Home Support Scheme (NHSS),
                which effectively finances long-term care for most of Ireland&apos;s older people.
                It costs the State just over €1 billion each year. You can apply for financial
                support to help pay for the cost of care in a nursing home through the Fair Deal scheme.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-[#0F2744] mb-4">
              How long will it take to get approval?
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              At present, the average waiting time is about four to six weeks — but this can vary
              depending on the number of applications the HSE has at any one time and individual
              circumstances. That waiting time starts when a <strong>full, complete application</strong> is
              made on behalf of the person, and it can take quite a while to pull all the information
              together. The most important things are to be:
            </p>
            <ul className="list-none space-y-2 mb-6 pl-0">
              {["(i) Proactive", "(ii) Thorough"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-700 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#0D7C5F] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8 text-sm text-amber-900 leading-relaxed">
              <strong>Important:</strong> If an individual was admitted to a nursing home from the
              community before the Fair Deal application was approved, the cost of nursing home care
              is borne by the individual or their family. The HSE will not cover it. Fair Deal
              funding cannot be backdated.
            </div>

            <div className="bg-[#0F2744] text-white rounded-2xl p-6 lg:p-8 mb-10">
              <h2 className="text-2xl font-bold text-white mt-0 mb-6">
                The 3 Stages of the Fair Deal Application
              </h2>
              <div className="space-y-6">
                {[
                  {
                    num: "1",
                    title: "Care Needs Assessment",
                    desc: "The first step is applying for a Care Needs Assessment. This identifies whether or not the applicant needs long-term nursing home care. The assessment is carried out by a healthcare professional (e.g., a nurse) appointed by the HSE.",
                  },
                  {
                    num: "2",
                    title: "Financial Assessment",
                    desc: "The Financial Assessment determines what portion of the care cost the individual pays. It looks at all income and assets. Failing to list any asset may lead to extra charges or delay the application.",
                  },
                  {
                    num: "3",
                    title: "Nursing Home Loan (Optional)",
                    desc: "Also called Ancillary State Support, this is an optional feature that allows people to defer property-based contributions until after death — avoiding having to sell the family home during their lifetime.",
                  },
                ].map((stage) => (
                  <div key={stage.num} className="flex gap-5">
                    <div className="w-10 h-10 bg-[#0D7C5F] rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-white">
                      {stage.num}
                    </div>
                    <div>
                      <h3 className="font-bold text-white mb-1">{stage.title}</h3>
                      <p className="text-slate-300 text-sm leading-relaxed">{stage.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <h2 className="text-2xl font-bold text-[#0F2744] mb-4">
              How does the scheme work financially?
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              People generally contribute up to <strong>80% of their income</strong> towards the
              cost of their care and, depending on their level of income, up to{" "}
              <strong>7.5% of the value of any assets</strong> each year.
            </p>
            <p className="text-slate-600 leading-relaxed mb-4">
              Where assets include land and property, the contribution based on these can be deferred
              until after death under a Nursing Home Loan. Importantly, the 7.5% annual contribution
              from the value of the <strong>family home is only charged for three years</strong> —
              capped at 22.5% total. This means family members retain a minimum 77.5% ownership
              of the family home in the worst-case scenario.
            </p>

            <h2 className="text-2xl font-bold text-[#0F2744] mb-4">
              How does the Financial Assessment work?
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              The Financial Assessment looks at the entire income of the individual (or, if they
              are part of a couple, half of their combined income). The individual is asked to list
              all assets — including property, savings, pensions, and other income sources.
            </p>
            <p className="text-slate-600 leading-relaxed mb-4">
              An individual is allowed <strong>€36,000 in savings</strong> (€72,000 for a couple)
              which is not assessed. The following deductions are allowed against income:
            </p>
            <ul className="space-y-2 mb-6 text-slate-600">
              {[
                "Income tax, social insurance contributions and levies paid",
                "Interest on loans for the purchase, repair or improvement of the principal residence",
                "Rental payments for a rented principal residence where a partner or child under 21 lives there",
                "Some health expenses (excluding NHSS contributions)",
                "Maintenance payments under a separation agreement or court order",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg className="w-4 h-4 mt-1 text-[#0D7C5F] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="text-2xl font-bold text-[#0F2744] mb-4">
              What is the Nursing Home Loan (Ancillary State Support)?
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              The Nursing Home Loan is an additional support designed to ensure that people do not
              have to sell assets such as their home during their lifetime to meet their care costs.
            </p>
            <p className="text-slate-600 leading-relaxed mb-4">
              If you apply, the State pays both its own portion of the cost <em>and</em> the
              resident&apos;s property-based contribution — but the resident&apos;s portion is
              treated as a <strong>loan to the estate</strong>, repayable within one year of the
              resident&apos;s death or when the assets are realised.
            </p>
            <p className="text-slate-600 leading-relaxed mb-4">
              Payment results in the creation of a charge (a simple mortgage) in favour of the HSE
              against the relevant assets, registered with the Property Registration Authority.
            </p>

            <h2 className="text-2xl font-bold text-[#0F2744] mb-4">
              What does Fair Deal NOT cover?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                "Short-term care (respite, convalescent, or day-care)",
                "Extra fees charged by the nursing home for hairdressing, therapies or activities",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 bg-red-50 border border-red-100 rounded-xl p-4">
                  <svg className="w-4 h-4 mt-0.5 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-[#0F2744] text-white rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">Ready to start your application?</h2>
            <p className="text-slate-300 mb-6">
              Our team will guide you through every step of the process, ensuring your application
              is complete and submitted without delay.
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
