import axiomLogo from "figma:asset/dd98c7cae14ab0868abbc1f82d71a2cfd0debc73.png";
import { Facebook, Linkedin, Twitter, Youtube } from "lucide-react";
import { useNavigation } from "../contexts/NavigationContext";
import type { Page } from "../routes";

const links: { heading: string; items: { label: string; page: Page }[] }[] = [
  {
    heading: "Platform",
    items: [
      { label: "Solutions", page: "solutions" },
      { label: "Services", page: "services" },
      { label: "Pricing", page: "pricing" },
    ],
  },
  {
    heading: "Company",
    items: [
      { label: "Business Sectors", page: "sectors" },
      { label: "Resources", page: "resources" },
    ],
  },
  {
    heading: "Support",
    items: [
      { label: "Contact Us", page: "contact" },
      { label: "Book a Demo", page: "contact" },
      { label: "Start Free Trial", page: "contact" },
    ],
  },
];

export function Footer() {
  const { navigate } = useNavigation();

  return (
    <footer className="bg-[#0b4881] dark:bg-[#060f1e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <img
              src={axiomLogo}
              alt="Axiom ERP"
              className="h-8 brightness-0 invert mb-4"
            />
            <p className="text-blue-200 text-sm leading-relaxed mb-5">
              Empowering businesses with secure, scalable, and unified digital
              solutions. One platform for total operational control.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 transition flex items-center justify-center"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 transition flex items-center justify-center"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 transition flex items-center justify-center"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 transition flex items-center justify-center"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {links.map((col) => (
            <div key={col.heading}>
              <h4 className="font-semibold text-white mb-4 font-display text-xs uppercase tracking-widest">
                {col.heading}
              </h4>
              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <button
                      onClick={() => navigate(item.page)}
                      className="text-blue-200 hover:text-white text-sm transition-colors duration-200"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-blue-200 text-sm">
            © {new Date().getFullYear()} Axiom ERP. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-blue-200">
            <button
              type="button"
              onClick={() => navigate("privacy")}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => navigate("terms")}
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => navigate("cookies")}
              className="hover:text-white transition-colors"
            >
              Cookie Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
