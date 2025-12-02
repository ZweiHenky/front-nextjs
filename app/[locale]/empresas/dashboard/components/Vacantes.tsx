"use client";

import {
  Share,
  MoreHorizontal,
  Calendar,
  Clock,
  MapPin,
  DollarSign,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
 // getArchivedJobsByCompany,
  getDarfatJObsBYCompany,
 // getJobsByCompany,
  getPublishedJobsByCompany,
} from "@/utils/api.empresas/api.empresas.vacantes";

import { useEffect, useState } from "react";
import LoadingAnimation from "./Loading";
import { useRouter } from "next/navigation";
import { Job } from "@/app/[locale]/talento/types/job";


export default function Vacantes() {
  const [jobs] = useState([]); //setJobs
  const [publishedJobs, setPublishedJobs] = useState([]);
  const [draftJobs, setDraftJobs] = useState([]);
  const [archivedJobs] = useState([]); // setArchivedJobs
  const [loading, setLoading] = useState(true);

  const companyId = 2;

  const router = useRouter();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const publishedJobs = await getPublishedJobsByCompany(companyId);
        const draftData = await getDarfatJObsBYCompany(companyId);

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

  if (loading) return <LoadingAnimation />;

  return (
    <div className="min-h-screen bg-slate-800 text-white">
      <div className="flex">
        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-6xl">
            <h1 className="text-3xl font-bold text-white mb-8">
              Panel de Vacantes
            </h1>

            <Tabs defaultValue="todas" className="w-full">
              <TabsList className="grid w-full max-w-2xl grid-cols-4 mb-8 bg-slate-700">
                <TabsTrigger
                  value="todas"
                  className="data-[state=active]:bg-orange-500 data-[state=active]:text-white text-gray-300"
                >
                  Todas mis vacantes
                </TabsTrigger>
                <TabsTrigger
                  value="activas"
                  className="data-[state=active]:bg-orange-500 data-[state=active]:text-white text-gray-300"
                >
                  Activas
                </TabsTrigger>
                <TabsTrigger
                  value="revision"
                  className="data-[state=active]:bg-orange-500 data-[state=active]:text-white text-gray-300"
                >
                  En revisión
                </TabsTrigger>
                <TabsTrigger
                  value="archivadas"
                  className="data-[state=active]:bg-orange-500 data-[state=active]:text-white text-gray-300"
                >
                  Archivadas
                </TabsTrigger>
              </TabsList>

              <TabsContent value="todas" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Vacante Card */}
                  {Array.isArray(jobs) && jobs.length > 0 ? (
                    jobs.map((job: Job) => (
                      <Card
                        key={job.id}
                        className="bg-slate-700 border-slate-600 hover:border-orange-500 transition-colors"
                      >
                        <CardHeader className="pb-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-4">
                              <div className="space-y-2">
                                <h3 className="text-xl font-semibold text-white">
                                  {job.title}
                                </h3>
                                {/*   <p className="text-orange-400 font-medium">{job.company || "AZKAIT"}</p> */}
                                <p className="text-orange-400 font-medium">
                                  {job.department_name || "Tecnologia"}
                                </p>
                                <p className="text-orange-300 font-medium">
                                  {job.department_profile || "Desarrollador"}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-gray-400 hover:text-white"
                              >
                                <Share className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-gray-400 hover:text-white"
                              >
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </CardHeader>

                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-600 p-3 rounded-lg">
                              <div className="flex items-center space-x-2 text-gray-300 mb-1">
                                <MapPin className="w-4 h-4" />
                                <span className="text-sm">Ubicación</span>
                              </div>
                              <p className="text-white font-medium">
                                {job.location.state}
                                {", "}
                                {job.location.country}
                              </p>
                            </div>
                            <div className="bg-slate-600 p-3 rounded-lg">
                              <div className="flex items-center space-x-2 text-gray-300 mb-1">
                                <DollarSign className="w-4 h-4" />
                                <span className="text-sm">Salario</span>
                              </div>
                              <p className="text-white font-medium">
                                {job.salary_min && job.salary_max
                                  ? job.salary_min.amount ===
                                    job.salary_max.amount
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
                                Publicada:{" "}
                                {job.published_at &&
                                !isNaN(new Date(job.published_at).getTime())
                                  ? new Date(
                                      job.published_at
                                    ).toLocaleDateString(navigator.language)
                                  : "Pendiente"}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Clock className="w-4 h-4" />
                              <span>
                                Expira:{" "}
                                {job.applies_until &&
                                !isNaN(new Date(job.applies_until).getTime())
                                  ? new Date(
                                      job.applies_until
                                    ).toLocaleDateString(navigator.language)
                                  : "Pendiente"}
                              </span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-600">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-white">
                                {job.candidates}
                              </div>
                              <div className="text-sm text-gray-400">
                                Candidatos inscritos
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-white">
                                {job.slots}
                              </div>
                              <div className="text-sm text-gray-400">Slots</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-400">No hay vacantes activas</p>
                    </div>
                  )}

                  {/* Promotional Card */}
                  <Card className="bg-gradient-to-br from-orange-600 to-orange-700 text-white lg:col-span-2">
                    <CardContent className="p-6 space-y-4">
                      <h3 className="text-2xl font-semibold">
                        ¿Necesitas más candidatos?
                      </h3>

                      <p className="text-orange-100">
                        Mejora la visibilidad de tus vacantes con nuestros
                        servicios premium:
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <span className="text-sm">
                              Publicación destacada en búsquedas
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <span className="text-sm">
                              Acceso a base de datos premium
                            </span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <span className="text-sm">
                              Soporte personalizado de reclutamiento
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <span className="text-sm">
                              Análisis detallado de candidatos
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-4 pt-4">
                        <Button className="bg-white text-orange-600 hover:bg-gray-100">
                          Mejorar Plan
                        </Button>
                        <Button
                          variant="outline"
                          className="border-white text-white hover:bg-white hover:text-orange-600"
                        >
                          Más Información
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="activas" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Vacante Card */}
                  {Array.isArray(publishedJobs) && publishedJobs.length > 0 ? (
                    publishedJobs.map((job: Job) => (
                      <Card
                        key={job.id}
                        className="bg-slate-700 border-slate-600 hover:border-orange-500 transition-colors"
                      >
                        <CardHeader className="pb-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-4">
                              <div className="space-y-2">
                                <h3 className="text-xl font-semibold text-white">
                                  {job.title}
                                </h3>
                                <p className="text-orange-400 font-medium">
                                  {job.department_name || "Tecnologia"}
                                </p>
                                <p className="text-orange-300 font-medium">
                                  {job.department_profile || "Desarrollador"}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-gray-400 hover:text-white"
                              >
                                <Share className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-gray-400 hover:text-white"
                              >
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </CardHeader>

                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-600 p-3 rounded-lg">
                              <div className="flex items-center space-x-2 text-gray-300 mb-1">
                                <MapPin className="w-4 h-4" />
                                <span className="text-sm">Ubicación</span>
                              </div>
                              <p className="text-white font-medium">
                                {job.location.state}
                                {", "}
                                {job.location.country}
                              </p>
                            </div>
                            <div className="bg-slate-600 p-3 rounded-lg">
                              <div className="flex items-center space-x-2 text-gray-300 mb-1">
                                <DollarSign className="w-4 h-4" />
                                <span className="text-sm">Salario</span>
                              </div>
                              <p className="text-white font-medium">
                                {job.salary_min && job.salary_max
                                  ? job.salary_min.amount ===
                                    job.salary_max.amount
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
                                Publicada:{" "}
                                {job.published_at &&
                                !isNaN(new Date(job.published_at).getTime())
                                  ? new Date(
                                      job.published_at
                                    ).toLocaleDateString(navigator.language)
                                  : "Pendiente"}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Clock className="w-4 h-4" />
                              <span>
                                Expira:{" "}
                                {job.applies_until &&
                                !isNaN(new Date(job.applies_until).getTime())
                                  ? new Date(
                                      job.applies_until
                                    ).toLocaleDateString(navigator.language)
                                  : "Pendiente"}
                              </span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-600">
                            <div className="text-center">
                              <div
                                onClick={() =>
                                  router.push(
                                    `/empresas/pipeline?jobId=${job.id}&job_title=${job.title}`
                                  )
                                }
                                className="text-2xl font-bold text-white"
                              >
                                {job.candidates}
                              </div>
                              <div className="text-sm text-gray-400">
                                Candidatos inscritos
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-white">
                                {job.slots}
                              </div>
                              <div className="text-sm text-gray-400">Slots</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-400">No hay vacantes activas</p>
                    </div>
                  )}

                  {/* Promotional Card */}
                  <Card className="bg-gradient-to-br from-orange-600 to-orange-700 text-white lg:col-span-2">
                    <CardContent className="p-6 space-y-4">
                      <h3 className="text-2xl font-semibold">
                        ¿Necesitas más candidatos?
                      </h3>

                      <p className="text-orange-100">
                        Mejora la visibilidad de tus vacantes con nuestros
                        servicios premium:
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <span className="text-sm">
                              Publicación destacada en búsquedas
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <span className="text-sm">
                              Acceso a base de datos premium
                            </span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <span className="text-sm">
                              Soporte personalizado de reclutamiento
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <span className="text-sm">
                              Análisis detallado de candidatos
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-4 pt-4">
                        <Button className="bg-white text-orange-600 hover:bg-gray-100">
                          Mejorar Plan
                        </Button>
                        <Button
                          variant="outline"
                          className="border-white text-white hover:bg-white hover:text-orange-600"
                        >
                          Más Información
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="revision" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Vacante Card */}
                  {Array.isArray(draftJobs) && draftJobs.length > 0 ? (
                    draftJobs.map((job: Job) => (
                      <Card
                        key={job.id}
                        className="bg-slate-700 border-slate-600 hover:border-orange-500 transition-colors"
                      >
                        <CardHeader className="pb-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-4">
                              <div className="space-y-2">
                                <h3 className="text-xl font-semibold text-white">
                                  {job.title}
                                </h3>
                                <p className="text-orange-400 font-medium">
                                  {job.department_name || "Tecnologia"}
                                </p>
                                <p className="text-orange-300 font-medium">
                                  {job.department_profile || "Desarrollador"}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-gray-400 hover:text-white"
                              >
                                <Share className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-gray-400 hover:text-white"
                              >
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </CardHeader>

                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-600 p-3 rounded-lg">
                              <div className="flex items-center space-x-2 text-gray-300 mb-1">
                                <MapPin className="w-4 h-4" />
                                <span className="text-sm">Ubicación</span>
                              </div>
                              <p className="text-white font-medium">
                                {job.location.state}
                                {", "}
                                {job.location.country}
                              </p>
                            </div>
                            <div className="bg-slate-600 p-3 rounded-lg">
                              <div className="flex items-center space-x-2 text-gray-300 mb-1">
                                <DollarSign className="w-4 h-4" />
                                <span className="text-sm">Salario</span>
                              </div>
                              <p className="text-white font-medium">
                                {job.salary_min && job.salary_max
                                  ? job.salary_min.amount ===
                                    job.salary_max.amount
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
                                Publicada:{" "}
                                {job.published_at &&
                                !isNaN(new Date(job.published_at).getTime())
                                  ? new Date(
                                      job.published_at
                                    ).toLocaleDateString(navigator.language)
                                  : "Pendiente"}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Clock className="w-4 h-4" />
                              <span>
                                Expira:{" "}
                                {job.applies_until &&
                                !isNaN(new Date(job.applies_until).getTime())
                                  ? new Date(
                                      job.applies_until
                                    ).toLocaleDateString(navigator.language)
                                  : "Pendiente"}
                              </span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-600">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-white">
                                {job.candidates}
                              </div>
                              <div className="text-sm text-gray-400">
                                Candidatos inscritos
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-white">
                                {job.slots}
                              </div>
                              <div className="text-sm text-gray-400">Slots</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-400">No hay vacantes activas</p>
                    </div>
                  )}

                  {/* Promotional Card */}
                  <Card className="bg-gradient-to-br from-orange-600 to-orange-700 text-white lg:col-span-2">
                    <CardContent className="p-6 space-y-4">
                      <h3 className="text-2xl font-semibold">
                        ¿Necesitas más candidatos?
                      </h3>

                      <p className="text-orange-100">
                        Mejora la visibilidad de tus vacantes con nuestros
                        servicios premium:
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <span className="text-sm">
                              Publicación destacada en búsquedas
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <span className="text-sm">
                              Acceso a base de datos premium
                            </span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <span className="text-sm">
                              Soporte personalizado de reclutamiento
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <span className="text-sm">
                              Análisis detallado de candidatos
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-4 pt-4">
                        <Button className="bg-white text-orange-600 hover:bg-gray-100">
                          Mejorar Plan
                        </Button>
                        <Button
                          variant="outline"
                          className="border-white text-white hover:bg-white hover:text-orange-600"
                        >
                          Más Información
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="archivadas" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Vacante Card */}
                  {Array.isArray(archivedJobs) && archivedJobs.length > 0 ? (
                    archivedJobs.map((job: Job) => (
                      <Card
                        key={job.id}
                        className="bg-slate-700 border-slate-600 hover:border-orange-500 transition-colors"
                      >
                        <CardHeader className="pb-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-4">
                              {/*   <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                                <span className="text-white font-bold text-lg">AZ</span>
                              </div> */}
                              <div className="space-y-2">
                                {/*  <div className="flex items-center space-x-2">
                                  <Badge className="bg-green-600 text-white hover:bg-green-600">Activa</Badge>
                                  <Badge variant="outline" className="text-gray-300 border-gray-500">
                                    Premium
                                  </Badge>
                                </div> */}
                                <h3 className="text-xl font-semibold text-white">
                                  {job.title}
                                </h3>
                                {/*   <p className="text-orange-400 font-medium">{job.company || "AZKAIT"}</p> */}
                                <p className="text-orange-400 font-medium">
                                  {job.department_name || "Tecnologia"}
                                </p>
                                <p className="text-orange-300 font-medium">
                                  {job.department_profile || "Desarrollador"}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-gray-400 hover:text-white"
                              >
                                <Share className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-gray-400 hover:text-white"
                              >
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </CardHeader>

                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-600 p-3 rounded-lg">
                              <div className="flex items-center space-x-2 text-gray-300 mb-1">
                                <MapPin className="w-4 h-4" />
                                <span className="text-sm">Ubicación</span>
                              </div>
                              <p className="text-white font-medium">
                                {job.location.state}
                                {", "}
                                {job.location.country}
                              </p>
                            </div>
                            <div className="bg-slate-600 p-3 rounded-lg">
                              <div className="flex items-center space-x-2 text-gray-300 mb-1">
                                <DollarSign className="w-4 h-4" />
                                <span className="text-sm">Salario</span>
                              </div>
                              <p className="text-white font-medium">
                                {job.salary_min && job.salary_max
                                  ? job.salary_min.amount ===
                                    job.salary_max.amount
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
                                Publicada:{" "}
                                {job.published_at &&
                                !isNaN(new Date(job.published_at).getTime())
                                  ? new Date(
                                      job.published_at
                                    ).toLocaleDateString(navigator.language)
                                  : "Pendiente"}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Clock className="w-4 h-4" />
                              <span>
                                Expira:{" "}
                                {job.applies_until &&
                                !isNaN(new Date(job.applies_until).getTime())
                                  ? new Date(
                                      job.applies_until
                                    ).toLocaleDateString(navigator.language)
                                  : "Pendiente"}
                              </span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-600">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-white">
                                {job.candidates}
                              </div>
                              <div className="text-sm text-gray-400">
                                Candidatos inscritos
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-white">
                                {job.slots}
                              </div>
                              <div className="text-sm text-gray-400">Slots</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-400">No hay vacantes activas</p>
                    </div>
                  )}

                  {/* Promotional Card */}
                  <Card className="bg-gradient-to-br from-orange-600 to-orange-700 text-white lg:col-span-2">
                    <CardContent className="p-6 space-y-4">
                      <h3 className="text-2xl font-semibold">
                        ¿Necesitas más candidatos?
                      </h3>

                      <p className="text-orange-100">
                        Mejora la visibilidad de tus vacantes con nuestros
                        servicios premium:
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <span className="text-sm">
                              Publicación destacada en búsquedas
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <span className="text-sm">
                              Acceso a base de datos premium
                            </span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <span className="text-sm">
                              Soporte personalizado de reclutamiento
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <span className="text-sm">
                              Análisis detallado de candidatos
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-4 pt-4">
                        <Button className="bg-white text-orange-600 hover:bg-gray-100">
                          Mejorar Plan
                        </Button>
                        <Button
                          variant="outline"
                          className="border-white text-white hover:bg-white hover:text-orange-600"
                        >
                          Más Información
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}
