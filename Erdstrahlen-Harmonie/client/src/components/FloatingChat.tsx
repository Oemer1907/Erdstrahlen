import { FaWhatsapp, FaTelegramPlane } from "react-icons/fa";
import { motion } from "framer-motion";

export function FloatingChat() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <motion.a
        href="https://t.me/+4915128101486"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="bg-[#0088cc] text-white p-3.5 rounded-full shadow-lg shadow-[#0088cc]/25 hover:shadow-xl transition-shadow"
        aria-label="Chat on Telegram"
      >
        <FaTelegramPlane className="w-6 h-6" />
      </motion.a>

      <motion.a
        href="https://wa.me/4915128101486"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="bg-[#25D366] text-white p-3.5 rounded-full shadow-lg shadow-[#25D366]/25 hover:shadow-xl transition-shadow"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp className="w-6 h-6" />
      </motion.a>
    </div>
  );
}
