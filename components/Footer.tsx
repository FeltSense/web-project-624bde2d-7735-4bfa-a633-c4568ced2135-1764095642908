import React from 'react';
import { TrendingUp, Mail, Phone, MapPin, Twitter, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  const navigation = {
    platform: [
      { name: 'Investment Analytics', href: '#services' },
      { name: 'Portfolio Management', href: '#services' },
      { name: 'Risk Assessment', href: '#services' },
      { name: 'Market Intelligence', href: '#services' }
    ],
    company: [
      { name: 'About Us', href: '#about' },
      { name: 'Careers', href: '#contact' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'Contact', href: '#contact' }
    ],
    resources: [
      { name: 'Documentation', href: '#services' },
      { name: 'API Reference', href: '#services' },
      { name: 'Case Studies', href: '#testimonials' },
      { name: 'Blog', href: '#contact' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '#contact' },
      { name: 'Terms of Service', href: '#contact' },
      { name: 'Security', href: '#contact' },
      { name: 'Compliance', href: '#contact' }
    ]
  };

  const socialLinks = [
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'LinkedIn', icon: Linkedin, href: '#' },
    { name: 'GitHub', icon: Github, href: '#' }
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
          {/* Brand Column - Spans 4 columns */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-violet-600 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white font-['Sora']">GutCheck</span>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed max-w-sm">
              Empowering venture capital and fintech professionals with data-driven insights and intelligent decision-making tools.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-4">
              <a href="mailto:hello@gutcheck.io" className="flex items-center gap-3 text-slate-400 hover:text-violet-400 transition-colors duration-300 group">
                <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center group-hover:bg-violet-600/10 transition-colors duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-sm">hello@gutcheck.io</span>
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-3 text-slate-400 hover:text-violet-400 transition-colors duration-300 group">
                <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center group-hover:bg-violet-600/10 transition-colors duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="text-sm">+1 (234) 567-890</span>
              </a>
              <div className="flex items-center gap-3 text-slate-400">
                <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-sm">San Francisco, CA</span>
              </div>
            </div>
          </div>

          {/* Navigation Columns - Spans 8 columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Platform */}
            <div>
              <h3 className="text-white font-semibold font-['Sora'] mb-6 text-sm uppercase tracking-wider">
                Platform
              </h3>
              <ul className="space-y-4">
                {navigation.platform.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-slate-400 hover:text-violet-400 transition-colors duration-300 text-sm block"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-white font-semibold font-['Sora'] mb-6 text-sm uppercase tracking-wider">
                Company
              </h3>
              <ul className="space-y-4">
                {navigation.company.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-slate-400 hover:text-violet-400 transition-colors duration-300 text-sm block"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-white font-semibold font-['Sora'] mb-6 text-sm uppercase tracking-wider">
                Resources
              </h3>
              <ul className="space-y-4">
                {navigation.resources.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-slate-400 hover:text-violet-400 transition-colors duration-300 text-sm block"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-white font-semibold font-['Sora'] mb-6 text-sm uppercase tracking-wider">
                Legal
              </h3>
              <ul className="space-y-4">
                {navigation.legal.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-slate-400 hover:text-violet-400 transition-colors duration-300 text-sm block"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-16 pt-16 border-t border-slate-800">
          <div className="max-w-2xl">
            <h3 className="text-white font-bold font-['Sora'] text-xl mb-3">
              Stay Updated
            </h3>
            <p className="text-slate-400 mb-6">
              Get the latest insights on venture capital trends and fintech innovation delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-4 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-violet-600 transition-all duration-300"
              />
              <button
                type="submit"
                className="bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} GutCheck. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-violet-600 transition-all duration-300"
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>

            {/* Trust Badges */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="text-slate-500 text-sm">SOC 2 Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="text-slate-500 text-sm">GDPR Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
