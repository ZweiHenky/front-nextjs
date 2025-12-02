"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Check } from "lucide-react"

export default function LoadingAnimation() {
  const [loading, setLoading] = useState(true)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setLoading(false)
      setSuccess(true)
    })

    return () => clearTimeout(timer)
  }, [])


  return (
    <div className="flex flex-col items-center justify-center gap-8 p-8">
      <div className="relative flex items-center justify-center">
        {/* Loading spinner */}
        <motion.div
          className={`h-24 w-24 rounded-full border-4 ${loading ? "border-blue-500" : "border-green-500"} border-t-transparent`}
          initial={{ opacity: 1 }}
          animate={{
            opacity: loading ? 1 : 0,
            rotate: loading ? 360 : 0,
            scale: loading ? 1 : 1.2,
          }}
          transition={{
            rotate: {
              repeat: Number.POSITIVE_INFINITY,
              duration: 1,
              ease: "linear",
            },
            opacity: { duration: 0.3 },
            scale: { duration: 0.4 },
          }}
          aria-hidden={!loading}
        />

        {/* Success checkmark */}
        <motion.div
          className="absolute flex h-24 w-24 items-center justify-center rounded-full"
          initial={{ scale: 0, backgroundColor: "rgba(74, 222, 128, 0)" }}
          animate={{
            scale: success ? 1 : 0,
            backgroundColor: success ? "rgba(74, 222, 128, 1)" : "rgba(74, 222, 128, 0)",
          }}
          transition={{
            duration: 0.5,
            type: "spring",
            stiffness: 260,
            damping: 20,
            bounce: 0.5,
          }}
          aria-hidden={!success}
        >
          <motion.div
            initial={{ pathLength: 0, opacity: 0, scale: 0 }}
            animate={{
              pathLength: success ? 1 : 0,
              opacity: success ? 1 : 0,
              scale: success ? 1 : 0,
            }}
            transition={{
              pathLength: { duration: 0.5, delay: 0.2 },
              opacity: { duration: 0.3, delay: 0.2 },
              scale: {
                delay: 0.7,
                type: "spring",
                stiffness: 500,
                damping: 15,
                bounce: 0.7,
              },
            }}
          >
            <Check className="h-12 w-12 text-white" strokeWidth={3} />
          </motion.div>
        </motion.div>
      </div>

      {/* Status text with screen reader support */}
      <motion.div
        className="text-center"
        aria-live="polite"
        initial={{ y: 0 }}
        animate={{
          y: success ? [0, -10, 0] : 0,
        }}
        transition={{ type: "tween", duration: 0.6, repeat: Infinity }}
      >
        <p className="text-xl font-medium">{loading ? "Cargando..." : success ? "Exito!" : ""}</p>
        <p className="text-muted-foreground">
          {loading
            ? "Por favor, espere mientras procesamos su solicitud..."
            : success
              ? "Tu solicitud se ha procesado correctamente."
              : ""}
        </p>
      </motion.div>

    
    </div>
  )
}
