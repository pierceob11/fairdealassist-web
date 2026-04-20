import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FairDealAssist | Professional Fair Deal Application Assistance Ireland",
  description:
    "Expert help with your Fair Deal (Nursing Home Support Scheme) application from Eamon O'Brien FCA, PwC-trained Chartered Accountant. Nationwide from Dublin. From €275.",
};

const services = [
  {
    name: "Short Form Consultation",
    price: "€275",
    duration: "Up to 2 hours",
    description:
      "A focused Q&A session to understand how the Fair Deal Scheme applies to your specific situation. Ideal if you have questions before committing to the full process.",
    features: [
      "What income and assets are included?",
      "How is the family home treated?",
      "What happens if the home is sold or rented?",
      "Nursing Home Loan explained",
      "Implications for business owners and farmers",
      "Documents required for the application",
    ],
    cta: "Book a Consultation",
    highlight: false,
  },
  {
    name: "DIY Consultancy",
    price: "€650",
    duration: "Expert-assisted self-completion",
    description:
      "For those with a working knowledge of the Fair Deal Scheme who need expert guidance on the more complex aspects before completing and submitting the application themselves.",
    features: [
      "Validate your Applicant Contribution calculations",
      "Clarify which income and assets to include",
      "How does the 3-year rule apply to farms and businesses?",
      "How to handle loans or gifts made in the past 5 years",
      "Guidance on selling or renting the principal residence",
      "Reassessment implications explained",
    ],
    cta: "Get DIY Guidance",
    highlight: false,
  },
  {
    name: "Full Application Service",
    price: "€1,275",
    duration: "End-to-end application management",
    description:
      "Our most comprehensive service. We guide you through every step of the process, completing all forms and correspondence on your behalf — so you can focus on your family.",
    features: [
      "Initial consultation included",
      "Detailed financial review of all options",
      "All Fair Deal calculations completed for you",
      "All application forms completed and ready to sign",
      "Nursing Home Loan application (if applicable)",
      "All correspondence drafted and submitted",
      "Available by phone and email throughout",
      "Tips to ensure prompt application approval",
      "Advice on finding the right nursing home",
    ],
    cta: "Start Full Service",
    highlight: true,
  },
];

const faqs = [
  {
    q: "What is the Fair Deal Scheme?",
    a: "Fair Deal is the name given to the State's Nursing Home Support Scheme (NHSS), which effectively finances long-term care for most of Ireland's older people. It costs the State over €1 billion each year. You can apply for financial support to help pay for nursing home care through this scheme.",
  },
  {
    q: "How long does Fair Deal approval take?",
    a: "At present, the average waiting time is around four to six weeks from the date a full, complete application is submitted. This can vary depending on the number of applications the HSE has at any one time and individual circumstances. It's important to be proactive and thorough — the clock only starts when a complete application is received.",
  },
  {
    q: "How much will I contribute to the cost of care?",
    a: "People generally contribute up to 80% of their income towards the cost of their care and, depending on their level of income, up to 7.5% of the value of any assets each year. Importantly, the 7.5% annual contribution from the family home value is capped at three years (22.5% total) — so the family retains at least 77.5% of the home's value.",
  },
  {
    q: "What is the Nursing Home Loan (Ancillary State Support)?",
    a: "The Nursing Home Loan is an additional support designed to ensure people do not have to sell their home during their lifetime to meet care costs. If approved, the State pays both its own portion and the resident's contribution — but the resident's portion is treated as a loan, repayable within one year of the resident's death or when the assets are realised.",
  },
  {
    q: "Do I need to sell the family home to pay for nursing home care?",
    a: "Not necessarily. The Nursing Home Loan (Ancillary State Support) is specifically designed to avoid this. It allows you to defer the property-based element of your contribution until after death or when the property is sold. Families often retain 77.5% or more of the home's value.",
  },
  {
    q: "Can FairDealAssist help with complicated applications?",
    a: "Yes. Our Full Application Service is specifically designed to handle complex situations — including cases involving farms, businesses, rental income, gifts made to family members, marital breakups, or applications requiring re-submission. Note that complicated applications or re-submissions may incur additional fees.",
  },
  {
    q: "Is FairDealAssist independent?",
    a: "Yes. We do not accept commission from any nursing home or any other source. Our only obligation is to you and your family. This independence is core to our service.",
  },
  {
    q: "What savings are excluded from the financial assessment?",
    a: "An individual is allowed €36,000 in savings (€72,000 for a couple) that is not assessed as part of the Fair Deal financial assessment.",
  },
];

const steps = [
  {
    number: "01",
    title: "Get in Touch",
    description:
      "Call us on (086) 844 6681 or email Eamon@FairDealAssist.ie to arrange a confidential discussion at a time that suits you.",
  },
  {
    number: "02",
    title: "Choose Your Service",
    description:
      "We'll discuss your situation and recommend the most appropriate service — whether that's a short consultation or the full end-to-end application service.",
  },
  {
    number: "03",
    title: "We Handle the Rest",
    description:
      "We manage the application process with you every step of the way, ensuring it's completed accurately and submitted without delay.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="bg-[#0F2744] text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #0D7C5F 0%, transparent 50%), radial-gradient(circle at 80% 20%, #1a3a5c 0%, transparent 40%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#0D7C5F]/20 border border-[#0D7C5F]/40 rounded-full px-4 py-1.5 text-sm text-[#4DB891] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#4DB891] animate-pulse" />
              Nationwide service from Dublin · Est. 2019
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-6">
              Fair Deal Application
              <br />
              <span className="text-[#4DB891]">Done Right.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-8 max-w-2xl">
              The Fair Deal (Nursing Home Support Scheme) application is complex, time-sensitive,
              and financially significant. We make sure yours is completed accurately and approved
              without delay.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-[#0D7C5F] hover:bg-[#0f9472] text-white font-semibold rounded-xl transition-colors text-base"
              >
                Book a Free Consultation
              </Link>
              <Link
                href="/about-fair-deal"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-white/10 hover:bg-white/15 text-white font-medium rounded-xl transition-colors text-base border border-white/20"
              >
                What is Fair Deal?
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <section className="bg-[#0D7C5F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium">
            {[
              { icon: "🎓", text: "Qualified Chartered Accountant (FCA)" },
              { icon: "🏢", text: "PwC-Trained" },
              { icon: "✅", text: "35 Years' Experience" },
              { icon: "🇮🇪", text: "Nationwide Service" },
              { icon: "🔒", text: "Completely Independent" },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <span>{icon}</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT IS FAIR DEAL ── */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#0D7C5F] font-semibold text-sm uppercase tracking-wider mb-3">
                Understanding Your Options
              </p>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#0F2744] mb-5 leading-tight">
                What is the Fair Deal Scheme?
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Fair Deal is Ireland's State-funded Nursing Home Support Scheme (NHSS), which
                finances long-term nursing home care for older people. It costs the State over
                €1 billion each year and helps thousands of families each year.
              </p>
              <p className="text-slate-600 leading-relaxed mb-4">
                Under the scheme, you contribute up to <strong>80% of your income</strong> and
                up to <strong>7.5% of your assets</strong> per year — with the State covering
                the rest. The contribution from your family home is capped at{" "}
                <strong>22.5% (3 years)</strong>, meaning your family retains at least 77.5%
                of its value.
              </p>
              <p className="text-slate-600 leading-relaxed mb-6">
                There are three stages: a <strong>Care Needs Assessment</strong>, a{" "}
                <strong>Financial Assessment</strong>, and optionally a{" "}
                <strong>Nursing Home Loan</strong> — and the process must be done in this
                exact order.
              </p>
              <Link
                href="/about-fair-deal"
                className="inline-flex items-center gap-2 text-[#0D7C5F] font-semibold hover:gap-3 transition-all"
              >
                Read the full Fair Deal guide
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: "Care Needs Assessment",
                  desc: "Carried out by a healthcare professional appointed by the HSE to confirm long-term nursing home care is required.",
                  step: "Step 1",
                },
                {
                  title: "Financial Assessment",
                  desc: "Determines your contribution based on income and assets. Individual savings up to €36,000 are exempt.",
                  step: "Step 2",
                },
                {
                  title: "Nursing Home Loan",
                  desc: "Optional. Prevents you from having to sell your home. The State pays your property-based contribution as a loan repayable after death.",
                  step: "Step 3 (optional)",
                },
                {
                  title: "Start Early",
                  desc: "Fair Deal funding cannot be backdated. Applying before nursing home admission is strongly recommended to avoid uncovered costs.",
                  step: "Key tip",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm"
                >
                  <p className="text-[#0D7C5F] text-xs font-bold uppercase tracking-wider mb-2">
                    {item.step}
                  </p>
                  <h3 className="font-semibold text-[#0F2744] mb-2 text-sm">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[#0D7C5F] font-semibold text-sm uppercase tracking-wider mb-3">
              How We Can Help
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0F2744] mb-4">Our Services</h2>
            <p className="text-slate-500 leading-relaxed">
              Whether you need a quick Q&A session or someone to manage the entire application,
              we have a service to match your needs and situation.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.name}
                className={`relative rounded-2xl p-7 border flex flex-col ${
                  service.highlight
                    ? "bg-[#0F2744] text-white border-transparent shadow-2xl shadow-navy/20"
                    : "bg-white text-[#0F2744] border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                }`}
              >
                {service.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-[#0D7C5F] text-white text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="mb-5">
                  <h3
                    className={`text-xl font-bold mb-1 ${service.highlight ? "text-white" : "text-[#0F2744]"}`}
                  >
                    {service.name}
                  </h3>
                  <p className={`text-sm mb-4 ${service.highlight ? "text-slate-300" : "text-slate-500"}`}>
                    {service.duration}
                  </p>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span
                      className={`text-4xl font-bold ${service.highlight ? "text-[#4DB891]" : "text-[#0D7C5F]"}`}
                    >
                      {service.price}
                    </span>
                  </div>
                  <p className={`text-sm leading-relaxed ${service.highlight ? "text-slate-300" : "text-slate-600"}`}>
                    {service.description}
                  </p>
                </div>
                <ul className="space-y-2.5 mb-7 flex-1">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <svg
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${service.highlight ? "text-[#4DB891]" : "text-[#0D7C5F]"}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className={service.highlight ? "text-slate-200" : "text-slate-600"}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/#contact"
                  className={`inline-flex items-center justify-center px-5 py-3 rounded-xl font-semibold text-sm transition-colors ${
                    service.highlight
                      ? "bg-[#0D7C5F] hover:bg-[#0f9472] text-white"
                      : "bg-[#0F2744] hover:bg-[#1a3a5c] text-white"
                  }`}
                >
                  {service.cta}
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-slate-500 mt-6">
            Payment is taken in advance. Complicated applications or re-submissions may incur additional fees.
            Short form consultancy sessions are available at reduced rates.
          </p>
        </div>
      </section>

      {/* ── ABOUT / WHY US ── */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Credentials card */}
            <div className="bg-[#0F2744] text-white rounded-2xl p-8 lg:p-10">
              <p className="text-[#4DB891] font-semibold text-sm uppercase tracking-wider mb-6">
                About Your Consultant
              </p>
              <h2 className="text-2xl lg:text-3xl font-bold mb-2">Eamon O&apos;Brien FCA</h2>
              <p className="text-slate-300 text-sm mb-8">Qualified Chartered Accountant</p>
              <div className="space-y-5">
                {[
                  {
                    icon: "🎓",
                    title: "PwC-Trained Chartered Accountant",
                    desc: "Trained with PwC Chartered Accountants in Cork — one of the world's leading professional services firms.",
                  },
                  {
                    icon: "📅",
                    title: "35 Years' Experience",
                    desc: "Three and a half decades in financial services and consultancy, including pharmaceutical, healthcare, and the Central Bank of Ireland.",
                  },
                  {
                    icon: "🏦",
                    title: "Central Bank of Ireland",
                    desc: "Former experience working with Ireland's central banking authority — providing in-depth financial regulatory expertise.",
                  },
                  {
                    icon: "🔒",
                    title: "Completely Independent",
                    desc: "We accept no commission from nursing homes or any other source. Our only obligation is to you.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-10 h-10 bg-[#0D7C5F]/30 rounded-lg flex items-center justify-center flex-shrink-0 text-lg">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-sm mb-0.5">{item.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Why us text */}
            <div>
              <p className="text-[#0D7C5F] font-semibold text-sm uppercase tracking-wider mb-3">
                Why Choose FairDealAssist
              </p>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#0F2744] mb-6 leading-tight">
                Expert guidance when
                <br />
                it matters most
              </h2>
              <div className="space-y-5 text-slate-600 leading-relaxed">
                <p>
                  The Fair Deal application involves complex financial assessments, legal
                  considerations, and time-sensitive deadlines. An error or omission can delay
                  approval — and Fair Deal funding cannot be backdated.
                </p>
                <p>
                  Eamon O&apos;Brien FCA brings a level of financial expertise that is unmatched
                  in this space. As a PwC-trained Chartered Accountant with 35 years in financial
                  services, he understands not just the mechanics of the scheme, but the financial
                  planning implications for your family.
                </p>
                <p>
                  We work with clients and their families nationwide, providing a confidential,
                  personal service from our Dublin base — by email, phone, and in person.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { stat: "Est. 2019", label: "Serving families nationwide" },
                  { stat: "100%", label: "Independent, no commissions" },
                  { stat: "3 tiers", label: "To suit every situation" },
                  { stat: "FCA", label: "Highest accountancy designation" },
                ].map((item) => (
                  <div key={item.label} className="bg-white rounded-xl p-4 border border-slate-200">
                    <p className="text-2xl font-bold text-[#0D7C5F] mb-0.5">{item.stat}</p>
                    <p className="text-slate-500 text-sm">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[#0D7C5F] font-semibold text-sm uppercase tracking-wider mb-3">
              Simple Process
            </p>
            <h2 className="text-3xl font-bold text-[#0F2744]">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-8 left-1/3 right-1/3 h-0.5 bg-[#E2E8F0]" />
            {steps.map((step) => (
              <div key={step.number} className="relative text-center">
                <div className="w-16 h-16 bg-[#0F2744] text-white rounded-2xl flex items-center justify-center mx-auto mb-5 text-2xl font-bold">
                  {step.number}
                </div>
                <h3 className="text-lg font-bold text-[#0F2744] mb-2">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ANCHOR ── */}
      <div id="pricing" />

      {/* ── FAQ ── */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#0D7C5F] font-semibold text-sm uppercase tracking-wider mb-3">
              Common Questions
            </p>
            <h2 className="text-3xl font-bold text-[#0F2744]">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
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
          <div className="text-center mt-8">
            <Link
              href="/faq"
              className="text-[#0D7C5F] font-semibold text-sm hover:underline"
            >
              View all FAQs →
            </Link>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-16 lg:py-24 bg-[#0F2744] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-[#4DB891] font-semibold text-sm uppercase tracking-wider mb-3">
                Get in Touch
              </p>
              <h2 className="text-3xl lg:text-4xl font-bold mb-5 leading-tight">
                Start a confidential
                <br />
                conversation today
              </h2>
              <p className="text-slate-300 leading-relaxed mb-8">
                Reach out by phone or email to arrange a discussion at a time that suits you.
                There is no pressure or commitment — we&apos;re here to help you understand your
                options first.
              </p>
              <div className="space-y-4">
                <a
                  href="tel:+35312892400"
                  className="flex items-center gap-4 bg-white/5 hover:bg-white/10 rounded-xl px-5 py-4 transition-colors"
                >
                  <div className="w-10 h-10 bg-[#0D7C5F] rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-0.5">Office</p>
                    <p className="font-semibold text-white">(01) 289 2400</p>
                  </div>
                </a>
                <a
                  href="tel:+353864446681"
                  className="flex items-center gap-4 bg-white/5 hover:bg-white/10 rounded-xl px-5 py-4 transition-colors"
                >
                  <div className="w-10 h-10 bg-[#0D7C5F] rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-0.5">Mobile</p>
                    <p className="font-semibold text-white">(086) 844 6681</p>
                  </div>
                </a>
                <a
                  href="mailto:Eamon@FairDealAssist.ie"
                  className="flex items-center gap-4 bg-white/5 hover:bg-white/10 rounded-xl px-5 py-4 transition-colors"
                >
                  <div className="w-10 h-10 bg-[#0D7C5F] rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-0.5">Email</p>
                    <p className="font-semibold text-white">Eamon@FairDealAssist.ie</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-6 lg:p-8 text-[#0F2744]">
              <h3 className="font-bold text-xl mb-6">Send us a message</h3>
              <form className="space-y-4" action="mailto:Eamon@FairDealAssist.ie" method="POST">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D7C5F] focus:border-transparent"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D7C5F] focus:border-transparent"
                      placeholder="Your last name"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D7C5F] focus:border-transparent"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D7C5F] focus:border-transparent"
                    placeholder="(01) 000 0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    How can we help?
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D7C5F] focus:border-transparent resize-none"
                    placeholder="Tell us a little about your situation..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-[#0D7C5F] hover:bg-[#0f9472] text-white font-semibold rounded-xl transition-colors text-sm"
                >
                  Send Message
                </button>
                <p className="text-xs text-slate-400 text-center">
                  We respond to all enquiries within one business day.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
