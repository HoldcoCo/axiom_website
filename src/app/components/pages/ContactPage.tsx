import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { useNavigation } from "../../contexts/NavigationContext";
import { submitContactForm } from "../../lib/contactForm";
import { PageHead } from "../common/PageHead";

const CONTACT_DETAILS = [
  {
    icon: Mail,
    label: "Email Us",
    value: "info@axiomerp.com",
    sub: "We reply within 4 business hours",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "76 451 755",
    sub: "Mon–Fri, 9am–5pm",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "Beirut, Lebanon",
    sub: "Sodeco square block E first floor",
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Mon–Fri: 9am – 5pm",
    sub: "Emergency support 24/7",
  },
];

const REASONS = [
  // 'Request a Free Demo',
  // 'Start a Free Trial',
  // 'Get a Custom Quote',
  // 'Technical Support',
  // 'Partnership Inquiry',
  // 'General Question',
  "Product Enquiry",
  "Request for Information",
  "Suggestions",
  "Other",
];

type FormState = "idle" | "submitting" | "success" | "error";

const EMPTY_FORM = {
  name: "",
  email: "",
  company: "",
  phone: "",
  reason: "",
  message: "",
};

export function ContactPage() {
  const { navigate } = useNavigation();
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [form, setForm] = useState(EMPTY_FORM);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    setErrorMessage("");

    const result = await submitContactForm(form);

    if (result.ok) {
      setFormState("success");
      setForm(EMPTY_FORM);
      return;
    }

    setErrorMessage(result.message);
    setFormState("error");
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div>
      <PageHead page="contact" />
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#eff6ff] to-white dark:from-[#0a1628] dark:to-[#0d1e36] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold bg-blue-100 dark:bg-blue-900/40 text-[#0b4881] dark:text-blue-300 rounded-full mb-5 tracking-wide uppercase">
            Contact Us
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0f1c2e] dark:text-white mb-4">
            Let's talk about your{" "}
            <span className="text-[#0b4881] dark:text-blue-400">
              business goals
            </span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Whether you're ready to start or just exploring your options, our
            team is here to help. Get in touch and we'll respond within one
            business day.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-14 bg-white dark:bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form 3 cols */}
            <div className="lg:col-span-3">
              <div className="bg-white dark:bg-[#0f2040] rounded-2xl border border-border p-8 shadow-sm">
                <h2 className="font-display text-xl font-bold text-[#0f1c2e] dark:text-white mb-6">
                  Send us a message
                </h2>

                {formState === "success" ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0f1c2e] dark:text-white mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 mb-6">
                      Thank you for reaching out. Our team will get back to you
                      within one business day.
                    </p>
                    <button
                      onClick={() => {
                        setFormState("idle");
                        setErrorMessage("");
                      }}
                      className="px-5 py-2.5 text-sm font-semibold text-[#0b4881] dark:text-blue-400 border border-[#0b4881] dark:border-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {formState === "error" && errorMessage.length > 0 && (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-300"
                      >
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Sarah Al-Mansouri"
                          className="w-full px-4 py-2.5 rounded-xl border border-border bg-gray-50 dark:bg-[#0a1628] text-[#0f1c2e] dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0b4881] dark:focus:ring-blue-400 transition-all text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="sarah@company.com"
                          className="w-full px-4 py-2.5 rounded-xl border border-border bg-gray-50 dark:bg-[#0a1628] text-[#0f1c2e] dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0b4881] dark:focus:ring-blue-400 transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                          Company Name *
                        </label>
                        <input
                          type="text"
                          name="company"
                          required
                          value={form.company}
                          onChange={handleChange}
                          placeholder="TechCorp Solutions"
                          className="w-full px-4 py-2.5 rounded-xl border border-border bg-gray-50 dark:bg-[#0a1628] text-[#0f1c2e] dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0b4881] dark:focus:ring-blue-400 transition-all text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+971 50 123 4567"
                          className="w-full px-4 py-2.5 rounded-xl border border-border bg-gray-50 dark:bg-[#0a1628] text-[#0f1c2e] dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0b4881] dark:focus:ring-blue-400 transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        How can we help? *
                      </label>
                      <select
                        name="reason"
                        required
                        value={form.reason}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-border bg-gray-50 dark:bg-[#0a1628] text-[#0f1c2e] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0b4881] dark:focus:ring-blue-400 transition-all text-sm"
                      >
                        <option value="">Select Topic</option>
                        {REASONS.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your business and what you're looking to achieve with Axiom ERP..."
                        className="w-full px-4 py-2.5 rounded-xl border border-border bg-gray-50 dark:bg-[#0a1628] text-[#0f1c2e] dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0b4881] dark:focus:ring-blue-400 transition-all text-sm resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formState === "submitting"}
                      className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#0b4881] hover:bg-[#0a3d6e] disabled:opacity-70 text-white font-semibold rounded-xl transition-all font-display"
                    >
                      {formState === "submitting" ? (
                        <span className="flex items-center gap-2">
                          <svg
                            className="animate-spin w-4 h-4"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                          </svg>
                          Sending...
                        </span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" /> Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Contact Details 2 cols */}
            <div className="lg:col-span-2 space-y-5">
              {CONTACT_DETAILS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 bg-gray-50 dark:bg-[#0f2040] rounded-2xl p-5 border border-border"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#0b4881] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-0.5">
                        {item.label}
                      </div>
                      <div className="font-semibold text-sm text-[#0f1c2e] dark:text-white font-display">
                        {item.value}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        {item.sub}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Interactive Map */}
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl overflow-hidden border border-border">
                <div className="relative w-full h-64">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.2779486889647!2d35.51449!3d33.8886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151f17215880a78f%3A0x729182bae99836b4!2sSodeco%20Square!5e0!3m2!1sen!2slb!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Axiom ERP Office Location - Sodeco Square, Beirut"
                    className="absolute inset-0"
                  />
                </div>
                <div className="p-3 text-center bg-white dark:bg-[#0f2040]">
                  <a
                    href="https://maps.app.goo.gl/UTdvFKbm9aNDTyPy5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-gray-600 dark:text-gray-400 hover:text-[#0b4881] dark:hover:text-blue-400 transition-colors inline-flex items-center gap-1"
                  >
                    Sodeco square block E first floor, Beirut, Lebanon
                    <span>→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0b4881] dark:bg-[#060f1e]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Not ready to commit? That's fine.
          </h2>
          <p className="text-blue-200 mb-8 text-lg">
            Start with a no-obligation 30-day free trial. No credit card, no
            contracts. Just Axiom ERP doing what it does best making your
            business run better.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("contact")}
              className="px-7 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all font-display"
            >
              Start Now Free Trial
            </button>
            <button
              onClick={() => navigate("pricing")}
              className="px-7 py-3.5 border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all font-display"
            >
              View Pricing
            </button>
          </div>
        </div>
      </section>

      {/* <CTASection /> */}
    </div>
  );
}
