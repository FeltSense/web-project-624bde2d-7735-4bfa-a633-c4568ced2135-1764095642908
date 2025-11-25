'use client';

import Image from 'next/image';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "GutCheck transformed how we evaluate investment opportunities. Their data-driven insights helped us close our most successful deal to date.",
      author: "Sarah Chen",
      role: "Managing Partner",
      company: "Sequoia Capital",
      logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=120&h=40&fit=crop&q=80",
      avatar: "https://i.pravatar.cc/150?img=47"
    },
    {
      quote: "The due diligence process that used to take weeks now takes days. GutCheck's platform is indispensable for modern venture capital.",
      author: "Marcus Rodriguez",
      role: "Investment Director",
      company: "Andreessen Horowitz",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=120&h=40&fit=crop&q=80",
      avatar: "https://i.pravatar.cc/150?img=12"
    },
    {
      quote: "Finally, a platform that combines financial analytics with real-time market intelligence. GutCheck gives us the edge we need.",
      author: "Emily Watson",
      role: "Principal",
      company: "Benchmark",
      logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=120&h=40&fit=crop&q=80",
      avatar: "https://i.pravatar.cc/150?img=32"
    }
  ];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-4">
            Trusted by Leading Investors
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Top venture capital firms rely on GutCheck for data-driven investment decisions
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="mb-6">
                <div className="relative w-24 h-10 grayscale opacity-60">
                  <Image
                    src={testimonial.logo}
                    alt={testimonial.company}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              <p className="text-slate-600 text-base leading-relaxed mb-8 flex-grow">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-slate-900">{testimonial.author}</div>
                  <div className="text-sm text-slate-500">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
