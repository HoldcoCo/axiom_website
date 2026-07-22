import { ImageWithFallback } from "./figma/ImageWithFallback";

const testimonials = [
  {
    quote:
      "Reports used to take three to five days, stitched together from a dozen spreadsheet versions. Now Accounting and Analytics live in one platform and I get the numbers in real time.",
    author: "Sarah Johnson",
    role: "Operations Manager",
    company: "TechCorp Solutions",
    image:
      "https://images.unsplash.com/photo-1765648684613-b77086065bc1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGxhcHRvcCUyMHdvcmtpbmd8ZW58MXx8fHwxNzcwMzc0NjA5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    quote:
      "We were drowning in manual email and re-keying the same data everywhere. Axiom automated the repetitive work, and the whole team moves noticeably faster now.",
    author: "Michael Chen",
    role: "CEO",
    company: "Growth Enterprises",
    image:
      "https://images.unsplash.com/photo-1739285452621-59d92842fcc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBlb3BsZSUyMGhhbmRzaGFrZSUyMHBhcnRuZXJzaGlwfGVufDF8fHx8MTc3MDMyOTU0OXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    quote:
      "CRM, HR, and project management finally sit in one system instead of scattered tools. Onboarding is quicker and I can see status across every operation in real time.",
    author: "Emily Rodriguez",
    role: "Finance Director",
    company: "Urban Manufacturing",
    image:
      "https://images.unsplash.com/photo-1758518727888-ffa196002e59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NzAyODAyMzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light text-gray-900 dark:text-white mb-4">
              Join{" "}
              <span className="font-semibold italic text-[#0b4881] dark:text-[#3b82f6]">
                12,000+ businesses
              </span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              See what our customers have to say
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
                  "{testimonial.quote}"
                </p>

                <div className="hidden flex items-center gap-3">
                  <ImageWithFallback
                    src={testimonial.image}
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
