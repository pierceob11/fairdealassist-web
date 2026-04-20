import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs | FairDealAssist",
  description:
    "Frequently asked questions about the Fair Deal (Nursing Home Support Scheme) in Ireland — contributions, the Nursing Home Loan, application timelines, and more.",
};

const faqs = [
  {
    category: "The Scheme",
    questions: [
      {
        q: "What is the Fair Deal Scheme?",
        a: "Fair Deal is the name given to the State's Nursing Home Support Scheme (NHSS), which effectively finances long-term care for most of Ireland's older people. It costs the State just over €1 billion each year. You can apply for financial support to help pay for the cost of care in a nursing home through the Fair Deal scheme.",
      },
      {
        q: "Who is eligible for Fair Deal?",
        a: "You need to be ordinarily resident in Ireland and assessed by the HSE as requiring long-term nursing home care. Eligibility is determined through the Care Needs Assessment process.",
      },
      {
        q: "How long does Fair Deal approval take?",
        a: "At present, the average waiting time is about four to six weeks from when a full, complete application is submitted. This can vary depending on the number of applications the HSE has at any one time and individual circumstances. It is critical to apply as early as possible — Fair Deal funding cannot be backdated.",
      },
      {
        q: "What does Fair Deal NOT cover?",
        a: "Fair Deal does not cover: (1) Short-term care such as respite, convalescent or day-care; and (2) Extra fees charged by the nursing home for services like hairdressing, therapies or activities.",
      },
    ],
  },
  {
    category: "Financial Assessment",
    questions: [
      {
        q: "How much will I contribute to the cost of care?",
        a: "People generally contribute up to 80% of their income towards the cost of their care and, depending on their level of income, up to 7.5% of the value of any assets each year. The contribution from the family home is capped at three years (22.5% total), so the family retains at least 77.5% of the home's value.",
      },
      {
        q: "What savings are excluded from the financial assessment?",
        a: "An individual is allowed €36,000 in savings that is not assessed (€72,000 for a couple).",
      },
      {
        q: "What income is included in the financial assessment?",
        a: "The financial assessment looks at the entire income of the individual or, if the individual is part of a couple, half of their combined income. This includes pensions, rental income, interest on savings, and earned income. The assessment also considers all assets.",
      },
      {
        q: "What happens if the family home is sold?",
        a: "If the principal residence (family home) is sold while the individual is in nursing home care, a reassessment will apply. The proceeds of the sale may be taken into account as an asset. We strongly advise speaking with us before any decisions are made about selling the family home.",
      },
      {
        q: "What happens to rental income if the family home is rented out?",
        a: "If the family home is rented out while the individual is in nursing home care, the rental income is taken into account as part of the financial assessment. The applicant is allowed to retain a percentage of this income. Contact us for specific guidance on your situation.",
      },
      {
        q: "How are loans or gifts to family members treated?",
        a: "Loans or gifts made to family members within the past 5 years may be taken into account in the financial assessment and treated as a 'notional asset'. This is a complex area and one of the key reasons families benefit from professional guidance.",
      },
      {
        q: "What happens for farmers and business owners?",
        a: "The Fair Deal scheme has specific rules for farms and family businesses, including the 3-year rule. These cases are among the most complex and require careful handling. Our DIY and Full Service options can provide specific guidance for these situations.",
      },
    ],
  },
  {
    category: "Nursing Home Loan",
    questions: [
      {
        q: "What is the Nursing Home Loan (Ancillary State Support)?",
        a: "The Nursing Home Loan is an optional feature of the Fair Deal scheme designed to ensure people do not have to sell assets such as their home during their lifetime to meet their care costs. The State pays the resident's property-based contribution as a loan, which is repayable within one year of death or when the property is sold.",
      },
      {
        q: "Is the Nursing Home Loan automatic?",
        a: "No. The Nursing Home Loan (Ancillary State Support) is optional and must be applied for separately. It may be applied for at any time, not just when entering nursing home care. Applications are subject to the overall budget available to the HSE.",
      },
      {
        q: "What happens to the family home if the Nursing Home Loan is used?",
        a: "The HSE places a charge (a simple mortgage) against the relevant property and notifies the Property Registration Authority. The loan is repayable within one year of the resident's death or when the property is sold. The family retains at least 77.5% of the home's value in the worst case.",
      },
    ],
  },
  {
    category: "Our Service",
    questions: [
      {
        q: "Is FairDealAssist independent?",
        a: "Yes, completely. We accept no commission from nursing homes or any other source. Our only obligation is to you and your family. This independence is central to the service.",
      },
      {
        q: "Do you offer nationwide service?",
        a: "Yes. We provide a confidential nationwide service from our Dublin base. Our consultations are available by email, phone, or in-person meeting.",
      },
      {
        q: "When must payment be made?",
        a: "It is company policy to take payment for services in advance.",
      },
      {
        q: "Can you help with complicated applications or re-submissions?",
        a: "Yes. Our Full Service is designed to handle complex cases. Please note that complicated applications or re-submissions may incur additional fees.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      <section className="bg-[#0F2744] text-white py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#4DB891] font-semibold text-sm uppercase tracking-wider mb-3">
            Frequently Asked Questions
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold mb-5">FAQs</h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-2xl">
            Answers to the most common questions about the Fair Deal Scheme and our services.
            Can&apos;t find what you need? Call us on{" "}
            <a href="tel:+353864446681" className="text-[#4DB891] hover:underline">
              (086) 844 6681
            </a>
            .
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {faqs.map((section) => (
            <div key={section.category}>
              <h2 className="text-xl font-bold text-[#0F2744] mb-4 pb-2 border-b border-slate-200">
                {section.category}
              </h2>
              <div className="space-y-3">
                {section.questions.map((faq) => (
                  <details
                    key={faq.q}
                    className="group bg-white rounded-xl border border-slate-200 shadow-sm"
                  >
                    <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none font-semibold text-[#0F2744] text-sm">
                      <span>{faq.q}</span>
                      <svg
                        className="w-5 h-5 text-[#0D7C5F] flex-shrink-0 transition-transform group-open:rotate-45"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                      </svg>
                    </summary>
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                      {faq.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
          <div className="bg-[#0F2744] text-white rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">Have a question not answered here?</h2>
            <p className="text-slate-300 mb-6">
              Get in touch with Eamon directly — we&apos;re happy to discuss your specific situation.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="tel:+353864446681"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0D7C5F] hover:bg-[#0f9472] text-white font-semibold rounded-xl transition-colors"
              >
                Call (086) 844 6681
              </a>
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-white/10 hover:bg-white/15 text-white font-medium rounded-xl transition-colors border border-white/20"
              >
                Send a Message
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
