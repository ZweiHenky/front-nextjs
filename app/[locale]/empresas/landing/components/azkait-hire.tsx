"use client"
import { useEffect } from "react";
import { Star, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useRouter } from 'next/navigation';
import Header from "../../componentes/Header";
import { useSessionStore } from '../../../empresas/zustand/session';
import { useSessionStore as useSessionStoreTalento } from "@/store/auth/useSessionStore";
import { esLandingCompany } from "@/translate/es/landingCompany";
import { useTranslate } from "@/hooks/useTranslate";


interface CardData {
  name: string;
  title: string;
  experience: string;
  state: string;
  skills: string[];
  expectation: string;
  level: string;
}

const directories = {
    es: esLandingCompany
}

export default function AzkaitHire() {

  const { locale, getDictionary } = useTranslate(directories)

  const {hero} = getDictionary(locale)


  const router = useRouter();

    const {accessTokenCompany, userName} = useSessionStore()
    const {accessTokenTalento} = useSessionStoreTalento()
  
  useEffect(() => {
    
  if (!accessTokenCompany) {
    router.push('/empresas/login-empresas');
  }else if(accessTokenTalento){
    router.replace("/talento/")
  }
  }, [ router]);

  const handleClick = () => {
    router.push("/empresas/CrearVacante");
  };







  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 via-slate-700 to-orange-800/40">
      <Header />

      {/* Hero Section */}
      <section className="relative px-6 py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-900/20 via-slate-800/50 to-orange-600/30"></div>

        {/* Background blur elements */}
        <div className="absolute top-10 left-5 w-48 h-48 bg-orange-500/30 rounded-full blur-3xl"></div>
        <div className="absolute top-20 right-10 w-64 h-64 bg-orange-400/25 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-1/4 w-56 h-56 bg-orange-600/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/3 w-40 h-40 bg-orange-300/35 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-gradient-to-r from-orange-500/20 to-orange-700/15 rounded-full blur-3xl"></div>

        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {hero.title} {userName}
            <span className="inline-block ml-2">👋</span>
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            {hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={handleClick}
              size="lg"
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
            >
              {hero.button}
            </Button>
          </div>

          <div className="mt-6">
            <Button
              onClick={() =>
                window.open(
                  "https://reuniones.clientify.com/#/MariaJose-AzkaIT-30min/AzkaIT",
                  "_blank"
                )
              }
              variant="link"
              className="text-slate-300 hover:text-orange-400 font-medium underline underline-offset-4"
            >
              {hero.button2}
            </Button>
          </div>
        </div>
      </section>

      {/* Candidates Section - Carousel */}
      <section className="px-6 pb-16 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-orange-900/10 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto overflow-hidden">
          <div
            className="flex animate-scroll-infinite space-x-6"
            style={{
              width: "calc(200% + 1.5rem)",
            }}
          >
            {/* Candidates Section - Carousel */}
            {hero.cards && (
              <>
                {[...hero.cards, ...hero.cards].map((card: CardData, index: number) => {
                  const initials = card.name
                    .split(" ")
                    .map((n: string) => n[0])
                    .join("")
                    .substring(0, 2)
                    .toUpperCase();

                  const colors = [
                    { bg: "bg-blue-100", text: "text-blue-900" },
                    { bg: "bg-orange-100", text: "text-orange-900" },
                    { bg: "bg-purple-100", text: "text-purple-900" },
                    { bg: "bg-green-100", text: "text-green-900" },
                    { bg: "bg-red-100", text: "text-red-900" },
                  ];
                  const color = colors[index % colors.length];

                  const isApplied = card.state === "Aplicó";
                  const buttonClass = isApplied
                    ? "bg-blue-900 hover:bg-blue-800 text-white px-4 py-2"
                    : "bg-green-700 hover:bg-green-600 text-white px-4 py-2";

                  return (
                    <Card
                      key={index}
                      className="bg-slate-700/90 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow duration-200 border border-slate-600 relative min-w-[400px] flex-shrink-0"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-14 w-14">
                              <AvatarFallback
                                className={`${color.bg} ${color.text} font-semibold text-lg`}
                              >
                                {initials}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center space-x-2">
                                <h3 className="font-semibold text-white text-lg">
                                  {card.name}
                                </h3>
                                <CheckCircle className="h-5 w-5 text-blue-600 fill-current" />
                                <Star className="h-4 w-4 text-orange-500 fill-current" />
                              </div>
                              <p className="text-slate-300 font-medium">
                                {card.title}
                              </p>
                              <p className="text-slate-400 text-sm">
                                {card.experience}
                              </p>
                            </div>
                          </div>
                          <Button size="sm" className={buttonClass}>
                            {card.state}
                          </Button>
                        </div>

                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-2">
                            {card.skills.map((skill: string, i: number) => (
                              <Badge
                                key={i}
                                variant="outline"
                                className="text-xs border-green-300 text-green-700 bg-green-50 font-medium"
                              >
                                ✓ {skill}
                              </Badge>
                            ))}
                          </div>

                          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-600">
                            <div>
                              <p className="text-sm text-slate-400 mb-1">
                                {hero.tagExpectation}
                              </p>
                              <p className="font-semibold text-slate-200">
                                {card.expectation}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-slate-400 mb-1">
                                {hero.tagLevel}
                              </p>
                              <p className="font-semibold text-slate-200">
                                {card.level}
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </>
            )}
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes scroll-infinite {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll-infinite {
          animation: scroll-infinite 30s linear infinite;
        }
        
        .animate-scroll-infinite:hover {
          animation-play-state: paused;
        }
      `}</style>


    </div>
  )
}
