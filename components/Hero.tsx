import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative bg-slate-950 pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-48 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 -left-48 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-violet-600/10 border border-violet-600/20 rounded-full px-4 py-2">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
              <span className="text-sm font-semibold text-violet-300">
                Trusted by 500+ VCs & Investors
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-white font-[family-name:var(--font-sora)]">
              Invest with
              <span className="block mt-2 bg-gradient-to-r from-violet-400 to-emerald-400 bg-clip-text text-transparent">
                Confidence
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl text-slate-400 leading-relaxed max-w-xl">
              GutCheck delivers institutional-grade due diligence and risk analytics for venture capital firms. Make data-driven investment decisions with real-time insights.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                Request Demo
                <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="#pricing"
                className="inline-flex items-center justify-center border-2 border-violet-600 text-violet-400 hover:bg-violet-600 hover:text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300"
              >
                View Pricing
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-800">
              <div>
                <div className="text-3xl font-bold text-white font-[family-name:var(--font-sora)]">$2.4B</div>
                <div className="text-sm text-slate-500 mt-1">Assets Analyzed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white font-[family-name:var(--font-sora)]">98%</div>
                <div className="text-sm text-slate-500 mt-1">Accuracy Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white font-[family-name:var(--font-sora)]">24/7</div>
                <div className="text-sm text-slate-500 mt-1">Monitoring</div>
              </div>
            </div>
          </div>

          {/* Right Column - Dashboard Preview */}
          <div className="relative lg:ml-8">
            {/* Floating Card 1 - Top Right */}
            <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-2xl p-6 z-10 border border-slate-100 max-w-xs transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-emerald-400/10 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-slate-500">Portfolio Growth</div>
                  <div className="text-2xl font-bold text-slate-900">+24.5%</div>
                </div>
              </div>
            </div>

            {/* Floating Card 2 - Bottom Left */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-6 z-10 border border-slate-100 max-w-xs transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-violet-600/10 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-slate-500">Risk Score</div>
                  <div className="text-2xl font-bold text-slate-900">Low Risk</div>
                </div>
              </div>
            </div>

            {/* Main Dashboard Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900">
              <div className="aspect-[4/3] relative">
                <Image
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80"
                  alt="GutCheck Analytics Dashboard"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Dashboard Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                
                {/* Dashboard UI Elements */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <div className="h-2 bg-violet-600 rounded-full w-32"></div>
                      <div className="h-2 bg-emerald-400 rounded-full w-24"></div>
                      <div className="h-2 bg-slate-700 rounded-full w-16"></div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-2 bg-violet-600 rounded-full w-24"></div>
                      <div className="h-2 bg-emerald-400 rounded-full w-32"></div>
                      <div className="h-2 bg-slate-700 rounded-full w-20"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
