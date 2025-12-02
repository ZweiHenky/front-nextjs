"use client";

import { useEffect, useState } from "react";
import { CandidateCard } from "./CandidateCard";
import { Brain, Sparkles } from "lucide-react";
import {
  fetchCandidateRecommendations,
  getJobById,
  getPublishedJobsByCompany,
} from "@/utils/api.empresas/api.empresas.vacantes";
import { toast } from "react-hot-toast";

import { useSessionStore } from "../../zustand/session";
import { Job } from "@/app/[locale]/talento/types/job";
import { Candidate } from "@/app/[locale]/talento/types/candidate";
import { esLandingCompany } from "@/translate/es/landingCompany";
import { useTranslate } from "@/hooks/useTranslate";

const dictionaries = {
  es: esLandingCompany.searchIa
}

export default function DashBoard() {

  const {locale, getDictionary} = useTranslate(dictionaries)
  const {title, tip, moreCandidates, buttonNext, buttonPrevious, messageLoading, voidCandidates} = getDictionary(locale)

  const [publishedJobId, setPublishedJobId] = useState<string | null>(null);
  const [job, setJob] = useState<Job | null>(null);
  const [candidatos, setCandidatos] = useState<Candidate[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const {company_id} = useSessionStore()



  const companyId = Number(company_id);


  // Obtener companyId del sessionStorage
  useEffect(() => {
      if (companyId) {
        fetchPublishedJob(companyId);
      }
    
  }, []);

  // Obtener el primer trabajo publicado de la compañía
  const fetchPublishedJob = async (companyId: number) => {
    setLoading(true);
    try {
      const response = await getPublishedJobsByCompany(companyId);
      console.log("Trabajos publicados:", response.data);
      const firstJob = response.data[0];
      if (firstJob?.id) {
        setPublishedJobId(firstJob.id);
        console.log("Trabajo publicado:", firstJob);
      }
    } catch {
      toast.error("Error al obtener trabajos:");
    } finally {
      setLoading(false);
    }
  };

  // Obtener detalles del trabajo
  useEffect(() => {
    if (!publishedJobId) return;

    const fetchJobDetails = async () => {
      try {
        const response = await getJobById(publishedJobId);
        console.log(response.data);
        
        setJob(response.data);
      } catch {
        toast.error("Error al obtener el trabajo:");
      }
    };

    fetchJobDetails();
  }, [publishedJobId]);

  // Obtener candidatos recomendados
  useEffect(() => {
    if (!job) return;

    const fetchCandidatos = async () => {
      setLoading(true);
      const skills = Array.isArray(job.skills) ? job.skills.slice(0, 5) : [];
      const experiencia = String(job.experience_years || 0);

      try {
        const { data, totalPages } = await fetchCandidateRecommendations(
          skills,
          experiencia,
          page
        );
        setCandidatos(data);
        setTotalPages(totalPages);
      } catch {
        toast.error("Error al obtener candidatos:");
      } finally {
        setLoading(false);
      }
    };

    fetchCandidatos();
  }, [job, page]);

  // Render condicional si no hay trabajo aún
  if (!publishedJobId || !job)
    return (
      <div className="min-h-screen bg-slate-900">
        <div className="flex">
          <main className="flex-1 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Brain className="w-6 h-6 text-orange-500" />
              <h1 className="text-white text-2xl font-semibold">
                {title}
              </h1>
              <Sparkles className="w-5 h-5 text-orange-500" />
            </div>

            {!publishedJobId || !job ? (
              <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-md shadow-md">
                <p className="font-semibold">{tip.title}</p>
                <p className="text-sm">
                  {tip.message}
                </p>
              </div>
            ) : (
              <div className="space-y-6 mb-8">
                {loading ? (
                  <p className="text-white">{messageLoading}</p>
                ) : candidatos.length === 0 ? (
                  <p className="text-white">
                    {voidCandidates}
                  </p>
                ) : (
                  <>
                    {candidatos.map((candidato, key) => (
                      <CandidateCard
                        key={key}
                        name={candidato.full_name || "Nombre no disponible"}
                        title={candidato.title || "Título no disponible"}
                        skills={candidato.skills?.slice(0, 5) || []}
                        additionalSkills={
                          candidato.skills?.length > 3
                            ? candidato.skills.length - 3
                            : 0
                        }
                        country={candidato.country || "País desconocido"}
                        state={candidato.state || ""}
                        candidatoId={candidato.id}
                        jobId={publishedJobId}
                      />
                    ))}
                  </>
                )}

                {/* Paginación */}
                <div className="flex justify-center mt-6 space-x-2">
                  <button
                    disabled={page === 1}
                    onClick={() => setPage((prev) => prev - 1)}
                    className="px-4 py-2 border rounded disabled:opacity-50"
                  >
                    {buttonPrevious}
                  </button>
                  <span className="px-4 py-2 text-white">
                    {page} / {totalPages}
                  </span>
                  <button
                    disabled={page === totalPages}
                    onClick={() => setPage((prev) => prev + 1)}
                    className="px-4 py-2 border rounded disabled:opacity-50"
                  >
                    {buttonNext}
                  </button>
                </div>
              </div>
            )}

            <div className="bg-orange-500 rounded-lg p-6 text-center mt-6">
              <h2 className="text-white text-xl font-semibold mb-2">
                {moreCandidates.title}
              </h2>
              <p className="text-white text-sm opacity-90">
                {moreCandidates.message}
              </p>
            </div>
          </main>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="flex">
        <main className="flex-1 p-6">
          <div className="flex items-center gap-3 mb-6">
            <Brain className="w-6 h-6 text-orange-500" />
            <h1 className="text-white text-2xl font-semibold">
              {title}
            </h1>
            <Sparkles className="w-5 h-5 text-orange-500" />
          </div>

          <div className="space-y-6 mb-8">
            {loading ? (
              <p>{messageLoading}</p>
            ) : candidatos.length === 0 ? (
              <p>{voidCandidates}</p>
            ) : (
              <>
                {candidatos.map((candidato, key) => (
                  <CandidateCard
                    key={key}
                    name={candidato.full_name || "Nombre no disponible"}
                    title={candidato.title || "Título no disponible"}
                    skills={candidato.skills?.slice(0, 5) || []}
                    additionalSkills={
                      candidato.skills?.length > 3
                        ? candidato.skills.length - 3
                        : 0
                    }
                    country={candidato.country || "Pais desconocida"}
                    state={candidato.state || ""}
                    candidatoId={candidato.id}
                    jobId={publishedJobId}
                  />
                ))}
              </>
            )}

            {/* Paginación */}
            <div className="flex justify-center mt-6 space-x-2">
              <button
                disabled={page === 1}
                onClick={() => setPage((prev) => prev - 1)}
                className="px-4 py-2 border rounded disabled:opacity-50"
              >
                {buttonPrevious}
              </button>
              <span className="px-4 py-2">
                {page} / {totalPages}
              </span>
              <button
                disabled={page === totalPages}
                onClick={() => setPage((prev) => prev + 1)}
                className="px-4 py-2 border rounded disabled:opacity-50"
              >
                {buttonNext}
              </button>
            </div>
          </div>

          <div className="bg-orange-500 rounded-lg p-6 text-center">
            <h2 className="text-white text-xl font-semibold mb-2">
              {moreCandidates.title}
            </h2>
            <p className="text-white text-sm opacity-90">
              {moreCandidates.message}
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
