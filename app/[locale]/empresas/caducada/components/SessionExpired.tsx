"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, RotateCcw } from "lucide-react"

export default function SessionExpired() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-black">
      {/* Larger glowing orbs */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-blue-500/10 rounded-full blur-xl" />
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-blue-500/10 rounded-full blur-xl" />
      <div className="absolute top-1/2 right-10 w-24 h-24 bg-pink-500/10 rounded-full blur-xl" />

      <Card className="w-full max-w-md bg-slate-800/80 backdrop-blur-sm border-2 border-blue-500/50 shadow-2xl">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-orange-500" />
          </div>
          <CardTitle className="text-2xl font-bold text-white">Sesión Caducada</CardTitle>
          <p className="text-slate-300 text-sm">
            Tu sesión ha expirado por inactividad. Por favor, inicia sesión nuevamente para continuar.
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          <Button onClick={() => {
              localStorage.removeItem("company-session-storage")
              window.location.href = '/empresas/login-empresas'
            }
          }
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition-all duration-200 transform hover:scale-105"
            size="lg"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Volver a Iniciar Sesión
          </Button>

          <div className="text-center"></div>
        </CardContent>
      </Card>
    </div>
  )
}
