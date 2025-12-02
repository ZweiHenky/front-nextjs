"use client";

import {
  Share,
  Calendar,
  Clock,
  MapPin,
  DollarSign,
  Brain,
  LucideLoader,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  getDarfatJObsBYCompany,
  getPublishedJobsByCompany,
} from "@/utils/api.empresas/api.empresas.vacantes";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSessionStore } from "../../zustand/session";
import { Job } from "@/app/[locale]/talento/types/job";
import { esLandingCompany } from "@/translate/es/landingCompany";
import { useTranslate } from "@/hooks/useTranslate";

const dictionaries = {
    es: esLandingCompany.vacants
}

export default function Vacantes() {

  const {locale, getDictionary} = useTranslate(dictionaries);

  const {title, tabs, messageVoidReview, messageVoidActive, messageLoading, location, salary, status, expire, numCandidate, slots, buttonPipeline} = getDictionary(locale);

  const [publishedJobs, setPublishedJobs] = useState([]);
  const [draftJobs, setDraftJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const {company_id} = useSessionStore();


  const router = useRouter();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const publishedJobs = await getPublishedJobsByCompany(company_id!);
        const draftData = await getDarfatJObsBYCompany(company_id!);
        setDraftJobs(draftData.data || []);
        setPublishedJobs(publishedJobs.data || []);
      } catch (error) {
        console.error("Error al obtener trabajos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (loading) return <>
    <div className="min-h-screen flex items-center justify-center bg-slate-800">
      <div className="text-center">
        <LucideLoader className="mx-auto mb-4 h-12 w-12 animate-spin text-white" />
        <p className="text-white">{messageLoading}</p>
      </div>
    </div>
  </>;

  return (
    <div className="min-h-screen bg-slate-800 text-white">
      <div className="flex">


        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-6xl">
            <h1 className="text-3xl font-bold text-white mb-8">
              {title}
            </h1>

            <Tabs defaultValue="activas" className="w-full">
              <TabsList className="grid w-full max-w-2xl grid-cols-2 mb-8 bg-slate-700">
                {/*   <TabsTrigger
                  value="todas"
                  className="data-[state=active]:bg-orange-500 data-[state=active]:text-white text-gray-300"
                >
                  Todas mis vacantes
                </TabsTrigger> */}
                <TabsTrigger
                  value="activas"
                  className="data-[state=active]:bg-orange-500 data-[state=active]:text-white text-gray-300"
                >
                  {tabs.active}
                </TabsTrigger>
                <TabsTrigger
                  value="revision"
                  className="data-[state=active]:bg-orange-500 data-[state=active]:text-white text-gray-300"
                >
                  {tabs.review}
                </TabsTrigger>
                {/*  <TabsTrigger
                  value="archivadas"
                  className="data-[state=active]:bg-orange-500 data-[state=active]:text-white text-gray-300"
                >
                  Archivadas
                </TabsTrigger> */}
              </TabsList>


              <TabsContent value="activas" className="space-y-6 block">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Vacante Card */}
                  {Array.isArray(publishedJobs) && publishedJobs.length > 0 ? (
                    publishedJobs.map((job: Job) => (
                      <Card
                        key={job.id}
                        className="bg-slate-700 border-slate-600 hover:border-orange-500 transition-colors"
                      >
                        <CardHeader className="pb-4">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                            <div className="flex items-start space-x-4 w-full">
                              <div className="space-y-1 w-full">
                                <h3 className="text-lg sm:text-xl font-semibold text-white break-words">
                                  {job.title}
                                </h3>
                                <p className="text-orange-400 font-medium text-sm sm:text-base truncate">
                                  {job.department_name || "Tecnologia"}
                                </p>
                                <p className="text-orange-300 font-medium text-sm sm:text-base truncate">
                                  {job.department_profile || "Desarrollador"}
                                </p>
                              </div>
                            </div>
                            <div className="flex sm:items-center sm:justify-end gap-2">
                              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                                <button onClick={() => router.push(`/empresas/compartir?jobId=${job.id}`)} className="cursor-pointer">
                                  <Share className="w-4 h-4" />
                                </button>
                              </Button>
                              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                                <button onClick={() => router.push(`/empresas/recomendaciones?jobId=${job.id}`)} className="cursor-pointer">
                                  <Brain className="w-4 h-4" />
                                </button>
                              </Button>
                            </div>
                          </div>
                        </CardHeader>

                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="bg-slate-600 p-3 rounded-lg">
                              <div className="flex items-center space-x-2 text-gray-300 mb-1">
                                <MapPin className="w-4 h-4" />
                                <span className="text-sm">{location}</span>
                              </div>
                              <p className="text-white font-medium text-sm break-words">
                                {job?.location?.state ?? "N/A"}, {job?.location?.country ?? "N/A"}
                              </p>
                            </div>

                            <div className="bg-slate-600 p-3 rounded-lg">
                              <div className="flex items-center space-x-2 text-gray-300 mb-1">
                                <DollarSign className="w-4 h-4" />
                                <span className="text-sm">{salary}</span>
                              </div>
                              <p className="text-white font-medium text-sm">
                                {job.salary_min && job.salary_max
                                  ? job.salary_min.amount === job.salary_max.amount
                                    ? `$${job.salary_min.amount}`
                                    : `$${job.salary_min.amount} - $${job.salary_max.amount}`
                                  : "No especificado"}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-2 text-sm text-gray-400">
                            <div className="flex items-center space-x-2">
                              <Calendar className="w-4 h-4" />
                              <span>
                                {status}:{" "}
                                {job.published_at
                                  ? new Date(job.published_at).toLocaleDateString(navigator.language)
                                  : "Pendiente"}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Clock className="w-4 h-4" />
                              <span>
                                {expire}:{" "}
                                {job.applies_until
                                  ? new Date(job.applies_until).toLocaleDateString(navigator.language)
                                  : "Pendiente"}
                              </span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-600">
                            <div className="text-center">
                              <div
                                className="text-xl sm:text-2xl font-bold text-white"
                              >
                                {job.candidates}
                              </div>
                              <div className="text-xs sm:text-sm text-gray-400">{numCandidate}</div>
                            </div>
                            <div className="text-center">
                              <div className="text-xl sm:text-2xl font-bold text-white">{job.slots}</div>
                              <div className="text-xs sm:text-sm text-gray-400">{slots}</div>
                            </div>
                            
                          </div>
                          <div className="p-2 bg-amber-500 cursor-pointer rounded-xl text-center" onClick={() =>
                                router.push(`/empresas/pipeline?jobId=${job.id}&job_title=${job.title}`)
                              }>
                            {buttonPipeline}
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-400">{messageVoidActive}</p>
                    </div>
                  )}

              
                </div>
              </TabsContent>

              <TabsContent value="revision" className="space-y-6 block">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Vacante Card */}
                  {Array.isArray(draftJobs) && draftJobs.length > 0 ? (
                    draftJobs.map((job: Job) => (
                      <Card
                        key={job.id}
                        className="bg-slate-700 border-slate-600 hover:border-orange-500 transition-colors"
                      >
                        <CardHeader className="pb-4">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                            <div className="flex items-start space-x-4 w-full">
                              <div className="space-y-1 w-full">
                                <h3 className="text-lg sm:text-xl font-semibold text-white break-words">
                                  {job.title}
                                </h3>
                                <p className="text-orange-400 font-medium text-sm sm:text-base truncate">
                                  {job.department_name || "Tecnologia"}
                                </p>
                                <p className="text-orange-300 font-medium text-sm sm:text-base truncate">
                                  {job.department_profile || "Desarrollador"}
                                </p>
                              </div>
                            </div>
                            {/*  <div className="flex sm:items-center sm:justify-end gap-2">
                              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                                <a onClick={() => router.push(`/empresas/compartir?jobId=${job.id}`)}>
                                  <Share className="w-4 h-4" />
                                </a>
                              </Button>
                              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                                <a onClick={() => router.push(`/empresas/recomendaciones?jobId=${job.id}`)}>
                                  <Brain className="w-4 h-4" />
                                </a>
                              </Button>
                            </div> */}
                          </div>
                        </CardHeader>

                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="bg-slate-600 p-3 rounded-lg">
                              <div className="flex items-center space-x-2 text-gray-300 mb-1">
                                <MapPin className="w-4 h-4" />
                                <span className="text-sm">{location}</span>
                              </div>
                              <p className="text-white font-medium text-sm break-words">
                                {job?.location?.state ?? "N/A"}, {job?.location?.country ?? "N/A"}
                              </p>
                            </div>

                            <div className="bg-slate-600 p-3 rounded-lg">
                              <div className="flex items-center space-x-2 text-gray-300 mb-1">
                                <DollarSign className="w-4 h-4" />
                                <span className="text-sm">{salary}</span>
                              </div>
                              <p className="text-white font-medium text-sm">
                                {job.salary_min && job.salary_max
                                  ? job.salary_min.amount === job.salary_max.amount
                                    ? `$${job.salary_min.amount}`
                                    : `$${job.salary_min.amount} - $${job.salary_max.amount}`
                                  : "No especificado"}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-2 text-sm text-gray-400">
                            <div className="flex items-center space-x-2">
                              <Calendar className="w-4 h-4" />
                              <span>
                                {status}:{" "}
                                {job.published_at
                                  ? new Date(job.published_at).toLocaleDateString(navigator.language)
                                  : "Pendiente"}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Clock className="w-4 h-4" />
                              <span>
                                {expire}:{" "}
                                {job.applies_until
                                  ? new Date(job.applies_until).toLocaleDateString(navigator.language)
                                  : "Pendiente"}
                              </span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-600">
                            <div className="text-center">
                              <div
                                onClick={() =>
                                  router.push(`/empresas/pipeline?jobId=${job.id}&job_title=${job.title}`)
                                }
                                className="text-xl sm:text-2xl font-bold text-white"
                              >
                                {job.candidates}
                              </div>
                              <div className="text-xs sm:text-sm text-gray-400">{numCandidate}</div>
                            </div>
                            <div className="text-center">
                              <div className="text-xl sm:text-2xl font-bold text-white">{job.slots}</div>
                              <div className="text-xs sm:text-sm text-gray-400">{slots}</div>
                            </div>
                                                                    
                          </div>

                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-400">{messageVoidReview}</p>
                    </div>
                  )}

            
                </div>

              </TabsContent>


            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}
