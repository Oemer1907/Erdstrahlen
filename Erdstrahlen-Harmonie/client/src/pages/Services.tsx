import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FloatingChat } from "@/components/FloatingChat";
import { Waves, Radio, Activity, PawPrint } from "lucide-react";

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col font-body bg-stone-50">
      <Navigation />
      
      {/* Header */}
      <section className="bg-primary text-primary-foreground pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 leaf-pattern" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold mb-4"
          >
            Unsere Leistungen
          </motion.h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Ganzheitliche Analysen und Lösungen für ein gesundes Wohnumfeld
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-8">
            <ServiceRow 
              title="Messungen vor Ort"
              desc="Wir analysieren Ihre Räume mit professionellem Equipment. Ob hochfrequente Strahlung (Mobilfunk, WLAN) oder niederfrequente Felder (Hausstrom) – wir machen den Elektrosmog sichtbar. Zusätzlich nutzen wir radiästhetische Methoden (Rute, Tensor), um geopathische Störzonen zu lokalisieren."
              icon={<Activity className="w-12 h-12 text-white" />}
              img="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop"
              reverse={false}
            />
            
            <ServiceRow 
              title="Entstörung & Harmonisierung"
              desc="Nach der Analyse lassen wir Sie nicht allein. Wir entwickeln individuelle Konzepte zur Sanierung und Harmonisierung Ihres Schlaf- und Arbeitsplatzes. Oft reichen kleine Veränderungen, um große Wirkungen zu erzielen. Bei Bedarf setzen wir bewährte Entstörgeräte ein."
              icon={<Radio className="w-12 h-12 text-white" />}
              img="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1000&auto=format&fit=crop"
              reverse={true}
            />

            <ServiceRow 
              title="Hilfe für Tiere"
              desc="Tiere reagieren oft sensibler als Menschen. Hunde sind Strahlenflüchter, Katzen hingegen Strahlensucher. Wenn Ihr Tier verhaltensauffällig ist oder chronisch krank, kann der Schlafplatz die Ursache sein. Wir prüfen Ställe, Körbchen und Volieren."
              icon={<PawPrint className="w-12 h-12 text-white" />}
              img="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=1000&auto=format&fit=crop"
              reverse={false}
            />
          </div>
        </div>
      </section>

      {/* Info Cards Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-display font-bold text-center mb-12 text-primary">
            Wichtige Begriffe der Radiästhesie
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <InfoCard 
              title="Wasseradern" 
              content="Untergrundströme, die durch Reibung an Gesteinsschichten Strahlungsfelder erzeugen können. Oft Ursache für Unruhe und Energieverlust."
            />
            <InfoCard 
              title="Currygitter" 
              content="Ein globales Gitternetz, das diagonal zu den Himmelsrichtungen verläuft. Kreuzungspunkte gelten als besonders biologisch wirksam."
            />
            <InfoCard 
              title="Benkergitter" 
              content="Ein energetisches Kubensystem, das oft in Verbindung mit anderen Gitternetzen stärkere Reizzonen bildet."
            />
            <InfoCard 
              title="Hartmanngitter" 
              content="Das Globalgitter, das die Erde horizontal in Nord-Süd und Ost-West Richtung umspannt. Benannt nach Dr. Ernst Hartmann."
            />
          </div>
        </div>
      </section>

      <Footer />
      <FloatingChat />
    </div>
  );
}

function ServiceRow({ title, desc, icon, img, reverse }: { title: string, desc: string, icon: React.ReactNode, img: string, reverse: boolean }) {
  return (
    <div className={`flex flex-col md:flex-row ${reverse ? 'md:flex-row-reverse' : ''} bg-white rounded-3xl overflow-hidden shadow-xl shadow-black/5`}>
      <div className="md:w-1/2 relative h-64 md:h-auto">
        <img src={img} alt={title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
      </div>
      <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
        <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center mb-6 shadow-lg shadow-primary/30">
          {icon}
        </div>
        <h3 className="text-2xl md:text-3xl font-display font-bold mb-4 text-primary">{title}</h3>
        <p className="text-muted-foreground leading-relaxed text-lg">{desc}</p>
      </div>
    </div>
  );
}

function InfoCard({ title, content }: { title: string, content: string }) {
  return (
    <div className="p-6 rounded-xl bg-stone-50 border border-stone-100 hover:border-accent/50 hover:bg-white hover:shadow-lg transition-all duration-300">
      <Waves className="w-8 h-8 text-accent mb-4" />
      <h4 className="text-xl font-bold mb-3 text-primary">{title}</h4>
      <p className="text-sm text-muted-foreground leading-relaxed">{content}</p>
    </div>
  );
}
