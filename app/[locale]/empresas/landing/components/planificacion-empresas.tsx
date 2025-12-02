"use client"

import { Bell, Building2, Calendar, Search, Users, Star, MapPin, DollarSign, Clock, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"




export default function PlanificacionEmpresas() {

  

  const consultores = [
    {
      id: 1,
      nombre: "María González",
      especialidad: "Consultor Senior en Estrategia",
      experiencia: "8 años de experiencia",
      skills: ["Planificación Estratégica", "Análisis Financiero", "Gestión de Proyectos"],
      rating: "98/100",
      ubicacion: "Madrid, España",
      tarifa: "150 - 200 EUR/hora",
      disponibilidad: "Disponible",
      avatar: "/placeholder.svg?height=40&width=40&text=MG",
    },
    {
      id: 2,
      nombre: "Carlos Ruiz",
      especialidad: "Especialista en Transformación Digital",
      experiencia: "6 años de experiencia",
      skills: ["Digitalización", "Procesos", "Innovación"],
      rating: "95/100",
      ubicacion: "Barcelona, España",
      tarifa: "120 - 180 EUR/hora",
      disponibilidad: "Ocupado",
      avatar: "/placeholder.svg?height=40&width=40&text=CR",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <Building2 className="h-8 w-8 text-orange-500" />
              <span className="text-xl font-bold text-slate-800">Azkait</span>
              <span className="text-sm bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-medium">Empresas</span>
            </div>

            <nav className="hidden md:flex items-center space-x-6">
              <Button variant="ghost" className="text-slate-600 hover:text-orange-600">
                <Calendar className="h-4 w-4 mr-2" />
                Mis Proyectos
              </Button>
              <Button variant="ghost" className="text-slate-600 hover:text-orange-600">
                <Search className="h-4 w-4 mr-2" />
                Buscar Consultores
              </Button>
              <Button variant="ghost" className="text-slate-600 hover:text-orange-600">
                <Users className="h-4 w-4 mr-2" />
                Mi Equipo
              </Button>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5 text-slate-600" />
            </Button>
            <div className="flex items-center space-x-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder.svg?height=32&width=32&text=AZ" />
                <AvatarFallback>AZ</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium text-slate-700">Azkait</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/5 to-orange-500/5"></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
            Bienvenido a tu centro de planificación
            <span className="inline-block ml-2">🚀</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            En Azkait te ayudamos a acelerar el crecimiento de tu empresa: Conecta con los mejores consultores y
            especialistas en estrategia en minutos
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        
            <Button  
              size="lg"
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Publica un proyecto y recibe propuestas gratis
            </Button>
           
          </div>

          <div className="mt-6">
            <Button
              variant="link"
              className="text-blue-900 hover:text-orange-600 font-medium underline underline-offset-4"
            >
              Cotiza nuestros servicios de consultoría estratégica
            </Button>
          </div>
        </div>
      </section>

      {/* Consultores Section */}
      <section className="px-6 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {consultores.map((consultor) => (
              <Card
                key={consultor.id}
                className="bg-white shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={consultor.avatar || "/placeholder.svg"} />
                        <AvatarFallback className="bg-blue-100 text-blue-900 font-semibold">
                          {consultor.nombre
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold text-slate-800">{consultor.nombre}</h3>
                          <Star className="h-4 w-4 text-blue-600 fill-current" />
                        </div>
                        <p className="text-slate-600 text-sm">{consultor.especialidad}</p>
                        <p className="text-slate-500 text-xs">{consultor.experiencia}</p>
                      </div>
                    </div>
                    <Badge
                      variant={consultor.disponibilidad === "Disponible" ? "default" : "secondary"}
                      className={
                        consultor.disponibilidad === "Disponible"
                          ? "bg-green-100 text-green-800 hover:bg-green-100"
                          : "bg-gray-100 text-gray-600"
                      }
                    >
                      {consultor.disponibilidad}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {consultor.skills.map((skill, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="text-xs border-orange-200 text-orange-700 bg-orange-50"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-sm text-slate-600">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <TrendingUp className="h-4 w-4 text-blue-600" />
                          <span className="font-medium text-blue-900">{consultor.rating}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4 text-slate-400" />
                          <span>{consultor.ubicacion}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <div className="flex items-center space-x-1 text-sm">
                        <DollarSign className="h-4 w-4 text-slate-400" />
                        <span className="font-medium text-slate-700">{consultor.tarifa}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm text-slate-500">
                        <Clock className="h-4 w-4" />
                        <span>Respuesta rápida</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Feedback Button */}
      <div className="fixed right-0 top-1/2 transform -translate-y-1/2 z-50">
        <Button
          className="bg-blue-900 hover:bg-blue-800 text-white px-3 py-8 rounded-l-lg rounded-r-none shadow-lg writing-mode-vertical"
          style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
        >
          📝 Feedback
        </Button>
      </div>
    </div>
  )
}
