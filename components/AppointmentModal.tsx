"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { BookingForm } from "./BookingForm";

type AppointmentModalProps = {
  open: boolean;
  onClose: () => void;
};

export function AppointmentModal({ open, onClose }: AppointmentModalProps) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-cocoa/55 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Book an appointment"
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[1.5rem] bg-pearl p-4 shadow-2xl dark:bg-[#211715] sm:p-8"
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
          >
            <button
              aria-label="Close appointment modal"
              onClick={onClose}
              className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-cocoa text-pearl transition hover:bg-blush-600"
            >
              <X className="size-5" />
            </button>
            <div className="mb-6 pr-12">
              <p className="section-kicker">Reserve Your Glow</p>
              <h2 className="mt-2 font-display text-4xl font-bold text-cocoa dark:text-pearl">
                Online Appointment Booking
              </h2>
            </div>
            <BookingForm compact />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
