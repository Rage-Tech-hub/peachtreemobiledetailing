import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { BUSINESS } from "../data";
import { track } from "../lib/track";
import { ChatIcon } from "./Icons";

/** Desktop/tablet floating "text us" bubble. Appears after a short delay; hidden on mobile (sticky bar covers it). */
export default function TextBubble() {
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 6000);
    const t2 = setTimeout(() => setOpen(true), 9000);
    const t3 = setTimeout(() => setOpen(false), 17000);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 hidden items-end gap-3 md:flex">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="glass max-w-xs rounded-2xl rounded-br-sm p-4 text-sm shadow-2xl"
          >
            <p className="font-bold text-white">Questions? Text Kion directly.</p>
            <p className="mt-1 text-ink-soft">Send your vehicle and city — you’ll get a straight price back, not a sales call.</p>
            <button type="button" onClick={() => setOpen(false)} className="mt-2 text-xs text-mut underline-offset-2 hover:underline">
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.a
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        href={`sms:${BUSINESS.phoneSms}?&body=${encodeURIComponent("Hi Kion, I'd like a price for a detail. Vehicle: ")}`}
        onClick={() => track("click_sms", { location: "bubble" })}
        onMouseEnter={() => setOpen(true)}
        aria-label={`Text ${BUSINESS.phoneDisplay}`}
        className="ping-soft relative flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-[0_15px_40px_-10px_rgba(236,51,37,0.8)] transition hover:scale-105"
      >
        <ChatIcon className="h-6 w-6" />
      </motion.a>
    </div>
  );
}
