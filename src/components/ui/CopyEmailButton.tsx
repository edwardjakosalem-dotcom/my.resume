"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [message, setMessage] = useState("");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    },
    [],
  );

  function showMessage(nextMessage: string) {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    setMessage(nextMessage);
    timeoutRef.current = setTimeout(() => setMessage(""), 3000);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      showMessage("Email address copied to clipboard.");
    } catch {
      showMessage("Copy failed. Use the email address to contact me.");
    }
  }

  const copied = message === "Email address copied to clipboard.";

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy email address ${email}`}
        className="group inline-flex max-w-full items-center gap-3 rounded-lg border border-border bg-surface px-4 py-2.5 font-mono text-sm text-text-primary transition-colors hover:border-border-hover hover:bg-surface-elevated active:scale-[0.99]"
      >
        <span className="break-all">{email}</span>
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-border bg-bg text-text-muted transition-colors group-hover:text-text-primary">
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="check"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      </button>
      <span aria-live="polite" className="sr-only" role="status">
        {message}
      </span>
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className={`pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs shadow-lg ${
              copied ? "text-accent" : "text-text-primary"
            }`}
            aria-hidden="true"
          >
            {copied ? "Copied to clipboard" : "Copy failed"}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
