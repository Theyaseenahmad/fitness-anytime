import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Link from "next/link";

export default function Footer() {
return ( <footer className="border-t border-border bg-background mt-32"> <div className="container-x py-20"> <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-12">
{/* Brand */} <div className="lg:col-span-4"> <div className="flex items-center gap-3 mb-6"> <div className="w-9 h-9 border border-gold flex items-center justify-center"> <span className="font-serif text-gold text-lg leading-none">
AF </span> </div>

          <div className="font-serif text-xl tracking-wide">
            Fitness Anytime
          </div>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground max-w-sm">
          A premium 24/7 fitness club offering expert coaching,
          world-class equipment and a supportive community dedicated
          to helping you achieve lasting results.
        </p>
      </div>

      {/* Navigation */}
      <div className="lg:col-span-3">
        <div className="eyebrow mb-5">
          Explore
        </div>

        <ul className="space-y-3 text-sm">
          {[
            { to: "/", label: "Home" },
            { to: "/about", label: "About" },
            { to: "/facilities", label: "Facilities" },
            // { to: "/blog", label: "Blog" },
            { to: "/contact", label: "Contact" },
          ].map((l) => (
            <li key={l.to}>
              <Link
                href={l.to}
                className="text-foreground/80 hover:text-gold transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Contact */}
      <div className="lg:col-span-5">
        <div className="eyebrow mb-5">
          Visit Us
        </div>

        <ul className="space-y-4 text-sm text-foreground/80">
          <li className="flex gap-3">
            <MapPin
              size={16}
              className="text-gold mt-0.5 shrink-0"
            />
            <span>
              2nd, floor, Bds tower, opposite Green Garden Road, City Center,
              <br/> Patel Nagar
              <br />
             Gwalior, Madhya Pradesh 474002, India,
            </span>
          </li>

          <li className="flex gap-3">
            <Phone
              size={16}
              className="text-gold mt-0.5 shrink-0"
            />
            <a
              href="tel:+917898418925"
              className="hover:text-gold transition-colors"
            >
              +91 88154 68808
            </a>
          </li>

          <li className="flex gap-3">
            <Mail
              size={16}
              className="text-gold mt-0.5 shrink-0"
            />
            <a
              href="mailto:info@anytimefitness.com"
              className="hover:text-gold transition-colors"
            >
              info@anytimefitness.com
            </a>
          </li>

          <li className="flex gap-3">
            <Clock
              size={16}
              className="text-gold mt-0.5 shrink-0"
            />
            <span>
              Open 24 Hours · 7 Days a Week
            </span>
          </li>
        </ul>
      </div>
    </div>

    <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row gap-4 items-start md:items-center justify-between text-xs text-muted-foreground">
      <div>
        © {new Date().getFullYear()} Fitness Anytime · All Rights Reserved
      </div>

      <div>
        Built for strength, health and lasting results.
      </div>
    </div>
  </div>
</footer>

);
}
