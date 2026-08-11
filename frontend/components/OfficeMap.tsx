"use client";

import { motion } from "framer-motion";
import { Navigation, Phone, MapPin } from "lucide-react";
import { CONTACT_PHONE_E164, CONTACT_ADDRESS } from "@/components/FAQAndFooter";

const MAPS_EMBED_SRC =
  "https://maps.google.com/maps?q=Career+Platter,+RV+Building,+Geddalahalli+Main+Rd,+Bengaluru&t=&z=16&ie=UTF8&iwloc=&output=embed";

const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=RV+Building,+Geddalahalli+Main+Rd,+Bengaluru,+Karnataka+560094";

export default function OfficeMap() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative h-[400px] md:h-[500px] w-full overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none"
    >
      {/* Map canvas */}
      <iframe
        src={MAPS_EMBED_SRC}
        title="Medical Safar Headquarters — RV Building, Geddalahalli Main Rd, Bengaluru"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full border-0 grayscale opacity-90 dark:grayscale dark:invert dark:contrast-[.8] dark:opacity-80"
      />

      {/* Floating glass overlay */}
      <div className="absolute bottom-6 left-6 right-6 md:right-auto md:bottom-10 md:left-10 md:max-w-sm rounded-2xl border border-white/20 dark:border-white/10 bg-white/70 dark:bg-slate-900/70 p-6 shadow-2xl backdrop-blur-xl">
        <div className="flex items-start gap-2 mb-2">
          <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
            Medical Safar Headquarters
          </h3>
        </div>
        <p className="mb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {CONTACT_ADDRESS}
        </p>

        <div className="flex flex-wrap gap-3">
          <motion.a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-600"
          >
            <Navigation className="h-4 w-4" />
            Get Directions
          </motion.a>
          <motion.a
            href={`tel:${CONTACT_PHONE_E164}`}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/10 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 transition-colors hover:bg-white/80 dark:hover:bg-white/20"
          >
            <Phone className="h-4 w-4" />
            Call Us
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}
