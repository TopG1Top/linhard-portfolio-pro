"use client"
import { motion } from "framer-motion"
import { usePathname } from "next/navigation"

/** Route change: a calm fade, no exit choreography that would block the next page. */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  return (
    <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}
