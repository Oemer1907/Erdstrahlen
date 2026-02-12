import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FloatingChat } from "@/components/FloatingChat";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-body bg-stone-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* unsplash: foggy forest landscape nature calming */}
          <img 
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop" 
            alt="Natur Hintergrund" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight drop-shadow-lg">
              Schlafstörungen? <br className="hidden md:block" />
              <span className="text-accent">Elektrosensibilität?</span>
            </h1>
            
            <p className="text-lg md:text-2xl font-light max-w-2xl mx-auto mb-10 text-white/90 drop-shadow-md">
              Wir helfen Ihnen, Ihre Wohn- und Arbeitsräume zu entstören und wieder natürliche Balance zu finden.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/kontakt" className="px-8 py-4 rounded-full bg-accent hover:bg-accent/90 text-white font-bold text-lg shadow-lg shadow-accent/25 transition-all hover:scale-105 flex items-center justify-center gap-2">
                Kostenlose Beratung
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/leistungen" className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 font-semibold text-lg transition-all flex items-center justify-center">
                Mehr erfahren
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-primary">
              Gesundheit beginnt im Wohnraum
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Sie haben Schlafstörungen oder gesundheitliche Probleme, von denen Sie glauben, dass sie in Verbindung mit Belastungen durch Elektrosmog, Wasser- oder Erdstrahlen stehen können?
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card 
              icon={<Zap className="w-10 h-10 text-accent" />}
              title="Messungen vor Ort"
              desc="Professionelle Analyse mit modernen HF/NF Messgeräten oder klassisch mit Rute und Tensor."
            />
            <Card 
              icon={<ShieldCheck className="w-10 h-10 text-accent" />}
              title="Individuelle Lösungen"
              desc="Wir entwickeln Konzepte, um Ihre Wohnung, Ihren Schlaf- oder Arbeitsplatz nachhaltig zu entstören."
            />
            <Card 
              icon={<CheckCircle2 className="w-10 h-10 text-accent" />}
              title="Hilfe für Tiere"
              desc="Tiere leiden oft besonders unter geopathisch gestörten Plätzen. Wir helfen Ihren Vierbeinern."
            />
          </div>
        </div>
      </section>

      {/* Teaser Section */}
      <section className="py-24 bg-secondary/30 relative overflow-hidden">
        <div className="leaf-pattern absolute inset-0" />
        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            {/* unsplash: zen stones balance nature */}
            <img 
              src="https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=1000&auto=format&fit=crop" 
              alt="Balance" 
              className="rounded-2xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500"
            />
          </div>
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary">
              Bringen Sie Energie ins Gleichgewicht
            </h2>
            <p className="text-lg text-muted-foreground">
              Die meisten Säugetiere sind Strahlenflüchter. Sie leiden auf geopathisch gestörten Plätzen wie z. B. Wasseradern. Dort verlieren sie ihre Lebensenergie und werden bei dauerhaftem Aufenthalt krank.
            </p>
            <p className="text-lg text-muted-foreground">
              Nicht nur Tiere, auch Menschen brauchen einen strahlungsarmen Schlafplatz zur Regeneration.
            </p>
            <Link href="/ueber-mich" className="inline-flex items-center text-primary font-bold hover:text-accent transition-colors mt-4">
              Über meine Arbeit lesen <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingChat />
    </div>
  );
}

function Card({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-8 rounded-2xl shadow-lg shadow-black/5 border border-border/50 hover:shadow-xl hover:border-primary/20 transition-all"
    >
      <div className="mb-6 bg-secondary/50 w-16 h-16 rounded-full flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{desc}</p>
    </motion.div>
  );
}
