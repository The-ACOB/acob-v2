import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";

const EXPLORE_LINKS = [
  { label: "About ACOB", href: "/about" },
  { label: "Ongoing Olympiads", href: "/olympiads?tab=ongoing" },
  { label: "Previous Olympiads", href: "/olympiads?tab=previous" },
  { label: "Resources", href: "/resources" },
  { label: "Inside Excellence", href: "/podcasts" },
];

const ORG_LINKS = [
  { label: "Ambassadors", href: "/ambassadors" },
  { label: "Our Team", href: "/team" },
  { label: "Careers", href: "/careers" },
  { label: "Verify Certificate", href: "/verify" },
  { label: "Contact", href: "/contact" },
];

const SOCIALS = [
  { label: "Facebook", href: "https://www.facebook.com/appliedcognitiobd" },
  { label: "Instagram", href: "https://www.instagram.com/the.acobd" },
  { label: "YouTube", href: "https://www.youtube.com/@appliedcognitiobd" },
  { label: "LinkedIn", href: "http://linkedin.com/company/appliedcognitiobd" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t border-[#1e5145] bg-[#163c34] text-white"
      style={{ backgroundColor: "#163c34" }}
    >
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          {/* Brand Column using public/images/footer.png (mix-blend-screen knocks out black bg cleanly) */}
          <div className="flex flex-col gap-5">
            <Link href="/" className="inline-block w-fit" aria-label="ACOB Home">
              <Image
                src="/images/footer.png"
                alt="Applied Cognitio Olympiad Bangladesh"
                width={420}
                height={140}
                className="h-14 sm:h-16 w-auto object-contain mix-blend-screen select-none"
              />
            </Link>

            <p className="max-w-xs text-sm leading-relaxed text-white/80">
              We exist to close the gap between knowing an answer and understanding it, cultivating students across Bangladesh who ask better questions.
            </p>
          </div>

          {/* Explore Column */}
          <nav aria-label="Explore" className="flex flex-col gap-3">
            <span className="mb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 font-semibold">
              Explore
            </span>
            {EXPLORE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="w-fit text-sm text-white/85 hover:text-white transition-colors duration-150"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Organisation Column */}
          <nav aria-label="Organisation" className="flex flex-col gap-3">
            <span className="mb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 font-semibold">
              Organisation
            </span>
            {ORG_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="w-fit text-sm text-white/85 hover:text-white transition-colors duration-150"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Connect Column */}
          <div className="flex flex-col gap-3">
            <span className="mb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 font-semibold">
              Connect
            </span>
            <div className="flex flex-col gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-fit items-center gap-1.5 text-sm text-white/85 hover:text-white transition-colors duration-150"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/65 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </a>
              ))}
            </div>

            <div className="mt-3 pt-4 border-t border-white/15">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-white/60 mb-1.5">
                Admissions &amp; Desk
              </span>
              <a
                href="mailto:contact@theacob.com"
                className="inline-flex items-center gap-2 text-sm text-white/95 hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-white/75" />
                <span>contact@theacob.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-8 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2025–{year} Applied Cognitio Olympiad Bangladesh · Technology Partner{" "}
            <span className="text-white font-medium">Glitched Tech</span>
          </p>
          <p className="font-mono uppercase tracking-[0.14em] text-white/80">
            Dhaka, Bangladesh
          </p>
        </div>
      </Container>
    </footer>
  );
}
