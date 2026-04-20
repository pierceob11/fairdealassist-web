import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | FairDealAssist",
  description:
    "FairDealAssist is run by Eamon O'Brien FCA, a PwC-trained Chartered Accountant with 35 years of financial services experience. Nationwide from Dublin.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0F2744] text-white py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#4DB891] font-semibold text-sm uppercase tracking-wider mb-3">
            About Us
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold mb-5">
            Eamon O&apos;Brien FCA
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-2xl">
            Qualified Chartered Accountant, PwC-trained, with 35 years of financial services
            experience — helping Irish families navigate the Fair Deal process since 2019.
          </p>
        </div>
      </section>

      {/* About content */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-5 text-slate-600 leading-relaxed">
              <p>
                FairDealAssist is a nationwide professional advisory service helping individuals
                and families apply for the Fair Deal (Nursing Home Support Scheme) in Ireland.
                Based in Dublin, we work with clients across Ireland to ensure their applications
                are completed accurately and submitted without delay.
              </p>
              <p>
                The service was founded by <strong>Eamon O&apos;Brien FCA</strong>, a qualified
                Chartered Accountant who trained with PwC Chartered Accountants in Cork. Eamon
                has over 35 years&apos; experience in financial services and consultancy, including
                working with international pharmaceutical and healthcare companies and the Central
                Bank of Ireland.
              </p>
              <p>
                The Fair Deal application process is complex, time-sensitive, and financially
                significant. Errors or omissions can delay approval, and funding cannot be
                backdated. Eamon&apos;s financial expertise and deep knowledge of the scheme
                means your application gets done right, first time.
              </p>
              <p>
                Our aim is not only to assist with the financial aspects of the application, but
                also to provide tips, suggestions, and practical guidance to help families navigate
                the entire process — from initial assessment to choosing a nursing home.
              </p>
              <p>
                FairDealAssist is <strong>completely independent</strong>. We accept no commission
                from nursing homes or any other source. Our only obligation is to you and your
                family.
              </p>
            </div>

            {/* Credentials sidebar */}
            <div className="space-y-4">
              {[
                { icon: "🎓", label: "Qualification", value: "FCA (Fellow Chartered Accountant)" },
                { icon: "🏢", label: "Training", value: "PwC Chartered Accountants, Cork" },
                { icon: "📅", label: "Experience", value: "35+ years in financial services" },
                { icon: "🏦", label: "Background", value: "Central Bank of Ireland; pharma & healthcare" },
                { icon: "📍", label: "Based", value: "Dublin, Ireland" },
                { icon: "🇮🇪", label: "Service area", value: "Nationwide" },
                { icon: "📅", label: "Est.", value: "2019" },
                { icon: "🔒", label: "Independence", value: "No commission from any source" },
              ].map((item) => (
                <div key={item.label} className="bg-[#F8FAFC] rounded-xl px-5 py-4 border border-slate-200">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <p className="text-xs font-semibold text-[#0D7C5F] uppercase tracking-wider mb-0.5">{item.label}</p>
                      <p className="text-sm text-[#0F2744] font-medium">{item.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-14 bg-[#0F2744] text-white rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">Have a question for Eamon?</h2>
            <p className="text-slate-300 mb-6">
              Contact us by phone or email to arrange a confidential, no-obligation discussion.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="tel:+353864446681"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0D7C5F] hover:bg-[#0f9472] text-white font-semibold rounded-xl transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                (086) 844 6681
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
