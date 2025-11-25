'use client';

import { Check, X } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-6">
            Pre-Order GutCheck
          </h2>
          <p className="text-lg md:text-xl text-slate-500">
            Be among the first to experience data-driven investment decisions. Lock in exclusive early-bird pricing.
          </p>
        </div>

        {/* Feature Comparison Table */}
        <div className="max-w-5xl mx-auto">
          {/* Pricing Cards Header */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Free Plan */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md transition-all duration-300">
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-2">
                Free Trial
              </h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-slate-900">$0</span>
                <span className="text-slate-500 ml-2">/ 14 days</span>
              </div>
              <p className="text-slate-500 mb-6">
                Test the waters with limited access
              </p>
              <button
                onClick={() => window.location.href = '#contact'}
                className="w-full py-4 border-2 border-violet-600 text-violet-600 hover:bg-violet-600 hover:text-white font-semibold rounded-xl transition-all duration-300"
              >
                Start Free Trial
              </button>
            </div>

            {/* Pre-Order Plan - Featured */}
            <div className="bg-white rounded-2xl shadow-md border-2 border-violet-600 p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-emerald-400 text-slate-900 px-4 py-1 rounded-full text-sm font-semibold">
                  BEST VALUE
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-2">
                Pre-Order
              </h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-slate-900">$29</span>
                <span className="text-slate-500 ml-2">/ lifetime</span>
              </div>
              <p className="text-slate-500 mb-6">
                Limited early-bird pricing for founders
              </p>
              <button
                onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
                className="w-full py-4 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl transition-all duration-300 shadow-sm hover:shadow-md"
              >
                Pre-Order Now - $29
              </button>
            </div>

            {/* Standard Plan */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md transition-all duration-300">
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-2">
                Standard
              </h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-slate-900">$99</span>
                <span className="text-slate-500 ml-2">/ month</span>
              </div>
              <p className="text-slate-500 mb-6">
                Full access after launch
              </p>
              <button
                onClick={() => window.location.href = '#contact'}
                className="w-full py-4 border-2 border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold rounded-xl transition-all duration-300"
              >
                Coming Soon
              </button>
            </div>
          </div>

          {/* Feature Comparison Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="text-left py-6 px-8 text-slate-900 font-semibold">
                      Features
                    </th>
                    <th className="text-center py-6 px-6 text-slate-900 font-semibold">
                      Free Trial
                    </th>
                    <th className="text-center py-6 px-6 text-violet-600 font-semibold">
                      Pre-Order
                    </th>
                    <th className="text-center py-6 px-6 text-slate-900 font-semibold">
                      Standard
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {/* Core Features */}
                  <tr className="hover:bg-slate-50 transition-colors duration-200">
                    <td className="py-5 px-8 text-slate-700 font-medium">
                      Real-time Market Data
                    </td>
                    <td className="py-5 px-6 text-center">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center">
                          <Check className="w-4 h-4 text-emerald-400" />
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center bg-violet-50">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-violet-100 flex items-center justify-center">
                          <Check className="w-4 h-4 text-violet-600" />
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center">
                          <Check className="w-4 h-4 text-emerald-400" />
                        </div>
                      </div>
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors duration-200">
                    <td className="py-5 px-8 text-slate-700 font-medium">
                      AI-Powered Deal Analysis
                    </td>
                    <td className="py-5 px-6 text-center">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
                          <X className="w-4 h-4 text-slate-400" />
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center bg-violet-50">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-violet-100 flex items-center justify-center">
                          <Check className="w-4 h-4 text-violet-600" />
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center">
                          <Check className="w-4 h-4 text-emerald-400" />
                        </div>
                      </div>
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors duration-200">
                    <td className="py-5 px-8 text-slate-700 font-medium">
                      Portfolio Tracking
                    </td>
                    <td className="py-5 px-6 text-center">
                      <span className="text-sm text-slate-500">3 companies</span>
                    </td>
                    <td className="py-5 px-6 text-center bg-violet-50">
                      <span className="text-sm font-semibold text-violet-600">Unlimited</span>
                    </td>
                    <td className="py-5 px-6 text-center">
                      <span className="text-sm font-semibold text-slate-900">Unlimited</span>
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors duration-200">
                    <td className="py-5 px-8 text-slate-700 font-medium">
                      Custom Reports & Analytics
                    </td>
                    <td className="py-5 px-6 text-center">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
                          <X className="w-4 h-4 text-slate-400" />
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center bg-violet-50">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-violet-100 flex items-center justify-center">
                          <Check className="w-4 h-4 text-violet-600" />
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center">
                          <Check className="w-4 h-4 text-emerald-400" />
                        </div>
                      </div>
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors duration-200">
                    <td className="py-5 px-8 text-slate-700 font-medium">
                      Risk Assessment Engine
                    </td>
                    <td className="py-5 px-6 text-center">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
                          <X className="w-4 h-4 text-slate-400" />
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center bg-violet-50">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-violet-100 flex items-center justify-center">
                          <Check className="w-4 h-4 text-violet-600" />
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center">
                          <Check className="w-4 h-4 text-emerald-400" />
                        </div>
                      </div>
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors duration-200">
                    <td className="py-5 px-8 text-slate-700 font-medium">
                      Exclusive Founder Community
                    </td>
                    <td className="py-5 px-6 text-center">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
                          <X className="w-4 h-4 text-slate-400" />
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center bg-violet-50">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-violet-100 flex items-center justify-center">
                          <Check className="w-4 h-4 text-violet-600" />
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
                          <X className="w-4 h-4 text-slate-400" />
                        </div>
                      </div>
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors duration-200">
                    <td className="py-5 px-8 text-slate-700 font-medium">
                      Priority Support
                    </td>
                    <td className="py-5 px-6 text-center">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
                          <X className="w-4 h-4 text-slate-400" />
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center bg-violet-50">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-violet-100 flex items-center justify-center">
                          <Check className="w-4 h-4 text-violet-600" />
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center">
                          <Check className="w-4 h-4 text-emerald-400" />
                        </div>
                      </div>
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors duration-200">
                    <td className="py-5 px-8 text-slate-700 font-medium">
                      Lifetime Updates
                    </td>
                    <td className="py-5 px-6 text-center">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
                          <X className="w-4 h-4 text-slate-400" />
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center bg-violet-50">
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-violet-100 flex items-center justify-center">
                          <Check className="w-4 h-4 text-violet-600" />
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center">
                      <span className="text-sm text-slate-500">Monthly sub</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-16 text-center">
            <p className="text-sm text-slate-500 mb-6">Trusted by leading venture capital firms</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              <div className="text-slate-400 font-semibold text-lg">Sequoia</div>
              <div className="text-slate-400 font-semibold text-lg">a16z</div>
              <div className="text-slate-400 font-semibold text-lg">Y Combinator</div>
              <div className="text-slate-400 font-semibold text-lg">Benchmark</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
