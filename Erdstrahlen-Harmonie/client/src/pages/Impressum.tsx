import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FloatingChat } from "@/components/FloatingChat";

export default function Impressum() {
  return (
    <div className="min-h-screen flex flex-col font-body bg-stone-50">
      <Navigation />
      
      <section className="pt-32 pb-16 container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl font-display font-bold mb-8 text-primary">Impressum</h1>
        
        <div className="prose prose-stone prose-lg bg-white p-8 md:p-12 rounded-3xl shadow-lg">
          <h2>Angaben gemäß § 5 TMG</h2>
          <p>
            O. Krause<br />
            Radiästhesie & Baubiologie<br />
            Musterstraße 1<br />
            12345 Musterstadt
          </p>

          <h2>Kontakt</h2>
          <p>
            Telefon: 0151 28101486<br />
            E-Mail: Anfrage@energie-im-gleichgewicht.de
          </p>

          <h2>Streitschlichtung</h2>
          <p>
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: 
            <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer">
              https://ec.europa.eu/consumers/odr
            </a>.<br />
            Unsere E-Mail-Adresse finden Sie oben im Impressum.
          </p>
          <p>
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
          </p>

          <h2>Haftung für Inhalte</h2>
          <p>
            Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. 
            Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen.
          </p>
        </div>
      </section>

      <Footer />
      <FloatingChat />
    </div>
  );
}
