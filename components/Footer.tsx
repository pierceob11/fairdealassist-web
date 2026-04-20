import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#091b30] text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-[#0D7C5F] rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-base">F</span>
              </div>
              <span className="font-bold text-xl text-white tracking-tight">
                FairDeal<span className="text-[#4DB891]">Assist</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm text-slate-400">
              Professional Fair Deal (Nursing Home Support Scheme) application assistance
              provided by Eamon O&apos;Brien FCA. Nationwide service from Dublin.
              Completely independent — we accept no commission from nursing homes.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <a href="tel:+35312892400" className="flex items-center gap-2 hover:text-white transition-colors">
                <svg className="w-4 h-4 text-[#4DB891]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                (01) 289 2400
              </a>
              <a href="tel:+353864446681" className="flex items-center gap-2 hover:text-white transition-colors">
                <svg className="w-4 h-4 text-[#4DB891]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                (086) 844 6681
              </a>
              <a href="mailto:Eamon@FairDealAssist.ie" className="flex items-center gap-2 hover:text-white transition-colors">
                <svg className="w-4 h-4 text-[#4DB891]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                Eamon@FairDealAssist.ie
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/#services" className="hover:text-white transition-colors">Short Form Consultation</Link></li>
              <li><Link href="/#services" className="hover:text-white transition-colors">DIY Consultancy</Link></li>
              <li><Link href="/#services" className="hover:text-white transition-colors">Full Application Service</Link></li>
              <li><Link href="/nursing-home-research" className="hover:text-white transition-colors">Nursing Home Research</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about-fair-deal" className="hover:text-white transition-colors">About Fair Deal</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Eamon</Link></li>
              <li><Link href="/#pricing" className="hover:text-white transition-colors">Fees</Link></li>
              <li><Link href="/#contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} FairDealAssist. All rights reserved. Registered in Ireland.</p>
          <p>Professional Fair Deal Application Assistance · Dublin, Ireland</p>
        </div>
      </div>
    </footer>
  );
}
