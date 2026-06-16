
// import { LinkedIn, Twitter, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { Globe, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background mt-32">
      <div className="container-x py-20">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 border border-gold flex items-center justify-center">
                <span className="font-serif text-gold text-lg leading-none">HS</span>
              </div>
              <div className="font-serif text-xl tracking-wide">Hisham &amp; Associates</div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground max-w-sm">
              A trusted chambers offering counsel of the highest standard in
              litigation, advisory, and dispute resolution across India.
            </p>
            <div className="flex items-center gap-3 mt-8">
              {[Globe, Globe, Globe].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold transition-colors"
                  aria-label="Social link"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="eyebrow mb-5">Navigate</div>
            <ul className="space-y-3 text-sm">
              {[
                { to: "/about", label: "About" },
                { to: "/practice-areas", label: "Practice Areas" },
                { to: "/team", label: "The Advocate" },
                { to: "/blog", label: "Journal" },
                { to: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link href={l.to} className="text-foreground/80 hover:text-gold transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="eyebrow mb-5">Chambers</div>
            <ul className="space-y-4 text-sm text-foreground/80">
              <li className="flex gap-3">
                <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                <span>Chamber No. 412,  Hazari Courts, Jabalpur 482001</span>
              </li>
              <li className="flex gap-3">
                <Phone size={16} className="text-gold mt-0.5 shrink-0" />
                <a href="tel:+917898418925" className="hover:text-gold transition-colors">+91 78984 18925</a>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="text-gold mt-0.5 shrink-0" />
                <a href="mailto:chambers@Hisham.in" className="hover:text-gold transition-colors">
                  chambers@Hisham.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row gap-4 items-start md:items-center justify-between text-[0.72rem] tracking-[0.15em] uppercase text-muted-foreground">
          <div>© {new Date().getFullYear()} Hisham &amp; Associates · All Rights Reserved</div>
          <div className="max-w-xl leading-relaxed normal-case tracking-normal text-xs">
            As per Bar Council of India rules, advocates are prohibited from
            advertising or soliciting work. This website is for informational
            purposes only and does not constitute legal advice.
          </div>
        </div>
      </div>
    </footer>
  );
}
