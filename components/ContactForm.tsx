'use client';

import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Mail, Phone, User, MessageSquare } from 'lucide-react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    const formData = new FormData(e.currentTarget);
    const formObject: any = {};
    formData.forEach((value, key) => { formObject[key] = value; });
    try {
      const response = await fetch('https://deep-api-server-2moiw.kinsta.app/api/form_submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form_data: formObject,
          form_id: 'contact_form',
          project_id: '624bde2d-7735-4bfa-a633-c4568ced2135',
          founder_id: '',
          submitted_at: new Date().toISOString()
        })
      });
      if (!response.ok) throw new Error('Failed');
      setStatus('success');
    } catch (error) { setStatus('error'); }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-slate-900 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgb(139, 92, 246) 1px, transparent 0)`,
          backgroundSize: '48px 48px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Info */}
          <div className="space-y-12">
            {/* Heading */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-600/10 border border-violet-600/20">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                <span className="text-sm font-semibold text-violet-400">Get in Touch</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-white font-['Sora']">
                Ready to Make Your
                <span className="block text-emerald-400 mt-2">Next Move?</span>
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed max-w-xl">
                Whether you're exploring investment opportunities or need strategic insights, our team at GutCheck is here to help you make informed decisions.
              </p>
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-violet-600/10 flex items-center justify-center group-hover:bg-violet-600/20 transition-all duration-300">
                  <Mail className="w-5 h-5 text-violet-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Email Us</h3>
                  <a href="mailto:hello@gutcheck.io" className="text-slate-400 hover:text-violet-400 transition-colors duration-300">
                    hello@gutcheck.io
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-violet-600/10 flex items-center justify-center group-hover:bg-violet-600/20 transition-all duration-300">
                  <Phone className="w-5 h-5 text-violet-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Call Us</h3>
                  <a href="tel:+1-555-123-4567" className="text-slate-400 hover:text-violet-400 transition-colors duration-300">
                    +1 (555) 123-4567
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-violet-600/10 flex items-center justify-center group-hover:bg-violet-600/20 transition-all duration-300">
                  <MessageSquare className="w-5 h-5 text-violet-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Response Time</h3>
                  <p className="text-slate-400">
                    Within 24 hours on business days
                  </p>
                </div>
              </div>
            </div>

            {/* Trust Badge */}
            <div className="pt-8 border-t border-slate-800">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 border-2 border-slate-900"></div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 border-2 border-slate-900"></div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-600 to-purple-600 border-2 border-slate-900"></div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Trusted by 500+ founders</p>
                  <p className="text-xs text-slate-500">Average response time: 4 hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:pt-8">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 relative">
              {/* Decorative Element */}
              <div className="absolute -top-3 -right-3 w-24 h-24 bg-emerald-400/10 rounded-full blur-2xl"></div>
              
              {status === 'success' ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-emerald-400/10 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 font-['Sora']">Message Sent!</h3>
                  <p className="text-slate-600 max-w-sm mx-auto">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 text-violet-600 hover:text-violet-700 font-semibold transition-colors duration-300"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-900 mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                        <User className="w-5 h-5" />
                      </div>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        placeholder="John Doe"
                        className="w-full pl-12 pr-5 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:border-violet-600 focus:ring-violet-600/20 outline-none transition-all duration-300 text-slate-900 placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                        <Mail className="w-5 h-5" />
                      </div>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        placeholder="john@example.com"
                        className="w-full pl-12 pr-5 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:border-violet-600 focus:ring-violet-600/20 outline-none transition-all duration-300 text-slate-900 placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  {/* Phone Field */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-slate-900 mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                        <Phone className="w-5 h-5" />
                      </div>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="+1 (555) 123-4567"
                        className="w-full pl-12 pr-5 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:border-violet-600 focus:ring-violet-600/20 outline-none transition-all duration-300 text-slate-900 placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-slate-900 mb-2">
                      Message
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-4 text-slate-400">
                        <MessageSquare className="w-5 h-5" />
                      </div>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell us about your project or inquiry..."
                        className="w-full pl-12 pr-5 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:border-violet-600 focus:ring-violet-600/20 outline-none transition-all duration-300 text-slate-900 placeholder:text-slate-400 resize-none"
                      ></textarea>
                    </div>
                  </div>

                  {/* Error Message */}
                  {status === 'error' && (
                    <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl">
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                      <p className="text-sm text-red-600">
                        Failed to send message. Please try again.
                      </p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
                  >
                    {status === 'loading' ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                      </>
                    )}
                  </button>

                  {/* Privacy Note */}
                  <p className="text-xs text-slate-500 text-center">
                    By submitting this form, you agree to our privacy policy and terms of service.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
