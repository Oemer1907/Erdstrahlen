import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FloatingChat } from "@/components/FloatingChat";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col font-body bg-stone-50">
      <Navigation />
      
      <section className="bg-primary text-primary-foreground pt-32 pb-16 relative">
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-display font-bold mb-4"
          >
            Über Mich
          </motion.h1>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-black/5 flex flex-col md:flex-row gap-12 items-start">
            
            <div className="w-full md:w-1/3 flex-shrink-0">
               {/* unsplash: professional man portrait outdoors natural light */}
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg mb-6 bg-stone-200">
                 <img 
                  src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1000&auto=format&fit=crop" 
                  alt="O. Krause" 
                  className="w-full h-full object-cover"
                 />
              </div>
            </div>

            <div className="flex-1 space-y-6">
              <div>
                <h2 className="text-3xl font-display font-bold text-primary mb-2">O. Krause</h2>
                <p className="text-accent font-semibold text-lg">Radiästhesie & Baubiologie</p>
              </div>

              <div className="prose prose-stone text-muted-foreground leading-relaxed">
                <p>
                  Als erfahrener Baubiologe und Rutengänger habe ich es mir zur Aufgabe gemacht, Menschen zu helfen, die unter unsichtbaren Umweltbelastungen leiden.
                </p>
                <p>
                  Mein Schwerpunkt liegt auf der Detektion und Harmonisierung von Elektrosmog und Erdstrahlung. Ich glaube fest daran, dass ein gesunder Schlafplatz das Fundament für ein gesundes Leben ist.
                </p>
                <p>
                  Ich arbeite sowohl mit modernster Messtechnik als auch mit traditionellen Methoden der Radiästhesie, um ein ganzheitliches Bild Ihrer Wohnsituation zu erhalten.
                </p>
              </div>

              <div className="pt-6 border-t border-border">
                <h3 className="font-bold text-primary mb-4">Meine Kompetenzen</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    HF/NF Messtechnik
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    Geopathologie
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    Schlafplatzuntersuchung
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    Brunnensuche
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
      <FloatingChat />
    </div>
  );
}
