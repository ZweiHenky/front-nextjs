"use client"

import { Search, Bookmark, User, Settings, MapPin, DollarSign, Building2, Code, Plus, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"

export default function AzkaitJobs() {
  return (
    <div className="min-h-screen bg-slate-800 text-white">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-white">azkait</span>
            <span className="text-xl font-bold text-orange-500">Jobs</span>
          </div>

          <div className="flex items-center space-x-3">
            <Button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium">
              <Plus className="h-4 w-4 mr-2" />
              Subir CV
            </Button>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium">
              <User className="h-4 w-4 mr-2" />
              Usuario
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-900 min-h-screen p-6 border-r border-slate-700">
          {/* User Profile */}
          <div className="flex items-center space-x-3 mb-8">
            <div className="relative">
              <Avatar className="h-12 w-12 bg-slate-700">
                <AvatarFallback className="bg-slate-700 text-white">
                  <User className="h-6 w-6" />
                </AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-white">✓</span>
              </div>
            </div>
            <div>
              <p className="text-orange-500 text-sm">👋 ¡Bienvenido, Usuario!</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-2">
            <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white justify-start px-4 py-3 rounded-lg font-medium">
              <Send className="h-4 w-4 mr-3" />
              Mis postulaciones
            </Button>

            <Button
              variant="ghost"
              className="w-full text-slate-300 hover:text-white hover:bg-slate-800 justify-start px-4 py-3 rounded-lg"
            >
              <Search className="h-4 w-4 mr-3" />
              Buscar empleos
            </Button>

            <Button
              variant="ghost"
              className="w-full text-slate-300 hover:text-white hover:bg-slate-800 justify-start px-4 py-3 rounded-lg"
            >
              <Bookmark className="h-4 w-4 mr-3" />
              Empleos guardados
            </Button>

            <Button
              variant="ghost"
              className="w-full text-slate-300 hover:text-white hover:bg-slate-800 justify-start px-4 py-3 rounded-lg"
            >
              <User className="h-4 w-4 mr-3" />
              Mi perfil
            </Button>

            <Button
              variant="ghost"
              className="w-full text-slate-300 hover:text-white hover:bg-slate-800 justify-start px-4 py-3 rounded-lg"
            >
              <Settings className="h-4 w-4 mr-3" />
              Configuración
            </Button>
          </nav>

          {/* Footer */}
          <div className="mt-auto pt-8">
            <div className="border-t border-slate-700 pt-4">
              <p className="text-xs text-slate-400">Plataforma Azkait</p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-4xl">
            {/* Job Header */}
            <div className="flex items-start space-x-6 mb-8">
              <Avatar className="h-16 w-16 bg-orange-500">
                <AvatarFallback className="bg-orange-500 text-white text-xl font-bold">AZ</AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <h1 className="text-3xl font-bold text-white mb-2">Voice Network Engineer</h1>
                <p className="text-orange-500 text-lg font-semibold mb-4">AZKAIT</p>

                <div className="flex items-center space-x-6">
                  <Card className="bg-slate-700 border-slate-600">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-5 w-5 text-orange-500" />
                        <div>
                          <p className="text-sm text-slate-400">Ubicación</p>
                          <p className="font-semibold text-white">Monterrey, Mex</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-700 border-slate-600">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="h-5 w-5 text-green-500" />
                        <div>
                          <p className="text-sm text-slate-400">Salario</p>
                          <p className="font-semibold text-white">200 da - 500 da</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>

            {/* About Company */}
            <Card className="bg-slate-700 border-slate-600 mb-8">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Building2 className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl font-semibold text-white">Acerca de AZKAIT</h2>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  AZKAIT es una empresa mexicana que busca y conecta el mejor talento IT con empresas latinoamericanas y
                  de Estados Unidos.
                </p>
              </CardContent>
            </Card>

            {/* Job Description */}
            <Card className="bg-slate-700 border-slate-600">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Code className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl font-semibold text-white">Descripción del Puesto</h2>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Estamos en búsqueda de un talento en la búsqueda de un{" "}
                  <span className="text-orange-500 font-semibold">Tester Automatizador</span>, Ingeniero de la
                  infraestructura como Tester Automatizador.
                </p>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
