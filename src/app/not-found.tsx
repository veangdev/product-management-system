"use client";

import Link from "next/link";
import { Frown } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center bg-background text-foreground px-6">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="mb-6 flex items-center justify-center rounded-full bg-primary/10 p-6"
      >
        <Frown className="h-12 w-12 text-primary" />
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-5xl font-extrabold tracking-tight text-warning"
      >
        404
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-2 text-lg text-muted-foreground"
      >
        Oops! The page you’re looking for doesn’t exist. Might be{" "}
        <strong>it’s upcoming feature</strong>.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-background shadow-lg transition hover:bg-primary/80"
        >
          Go Home
        </Link>
      </motion.div>
    </div>
  );
}
