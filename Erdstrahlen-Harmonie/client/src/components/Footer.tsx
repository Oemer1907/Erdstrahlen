import { Link } from "wouter";
import logoImg from "@assets/Rune_freigestellt_1768660270891.png";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={logoImg} alt="Logo" className="h-10 w-auto brightness-0 invert" />
              <span className="font-display font-bold text-xl">Energie im Gleichgewicht</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed max-w-xs">
              Wir helfen Ihnen, Ihre Wohn- und Arbeitsräume zu entstören und ein gesundes Umfeld für Sie und Ihre Tiere zu schaffen.
            </p>
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Kontakt</h3>
            <div className="space-y-2 text-primary-foreground/80">
              <p className="font-semibold">O. Krause</p>
              <p>Radiästhesie & Baubiologie</p>
              <p className="mt-4">Telefon: 0151 28101486</p>
              <p>Email: Anfrage@energie-im-gleichgewicht.de</p>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Rechtliches</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <Link href="/impressum" className="hover:text-white transition-colors">
                  Impressum & Datenschutz
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="hover:text-white transition-colors">
                  Kontaktformular
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} O. Krause Radiästhesie & Baubiologie. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
}
