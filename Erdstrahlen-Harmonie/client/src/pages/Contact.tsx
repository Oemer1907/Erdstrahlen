import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { FloatingChat } from "@/components/FloatingChat";
import { Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col font-body bg-stone-50">
      <Navigation />
      
      <section className="bg-primary text-primary-foreground pt-32 pb-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-4xl md:text-6xl font-display font-bold mb-4"
          >
            Kontakt
          </motion.h1>
          <p className="text-lg opacity-90">Lassen Sie uns gemeinsam eine Lösung finden.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            
            {/* Info Section */}
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-3xl shadow-lg shadow-black/5">
                <h2 className="text-2xl font-display font-bold text-primary mb-6">Direkter Kontakt</h2>
                <div className="space-y-6">
                  <a href="tel:015128101486" className="flex items-center gap-4 text-foreground/80 hover:text-accent transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-semibold">Telefon</p>
                      <p className="text-lg">0151 28101486</p>
                    </div>
                  </a>

                  <a href="mailto:Anfrage@energie-im-gleichgewicht.de" className="flex items-center gap-4 text-foreground/80 hover:text-accent transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-semibold">E-Mail</p>
                      <p className="text-lg break-all">Anfrage@energie-im-gleichgewicht.de</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 text-foreground/80 group">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-semibold">Einsatzgebiet</p>
                      <p className="text-lg">Deutschlandweit</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-8 rounded-3xl bg-secondary/30 border border-secondary">
                <h3 className="font-bold text-primary mb-2">Hinweis zur Beratung</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Gerne biete ich Ihnen ein kostenloses telefonisches Erstgespräch an, um Ihre Situation zu besprechen und zu klären, ob eine Messung vor Ort sinnvoll ist.
                </p>
              </div>
            </div>

            {/* Form Section */}
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl shadow-black/5 border border-border/50">
              <h2 className="text-2xl font-display font-bold text-primary mb-6">Nachricht senden</h2>
              <ContactForm />
            </div>

          </div>
        </div>
      </section>

      <Footer />
      <FloatingChat />
    </div>
  );
}
