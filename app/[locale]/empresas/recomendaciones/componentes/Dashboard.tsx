"use client";

import { useEffect, useState } from "react";
import { CandidateCard } from "./CandidateCard";
import { Brain, Sparkles } from "lucide-react";
import {
  fetchCandidateRecommendations,
  getJobById,
  
} from "@/utils/api.empresas/api.empresas.vacantes";
import { useSearchParams } from "next/navigation";
import { Candidate } from "@/app/[locale]/talento/types/candidate";
import { Job } from "@/app/[locale]/talento/types/job";


export default function DashBoard() {
  // Params
  const searchParams = useSearchParams();
  const jobParam = searchParams?.get("jobId") ?? "";
 // const jobParam = searchParams.get("jobId");
  const [job, setJob] = useState<Job | null>(null);

  // Estados para candidatos
  const [candidatos, setCandidatos] = useState<Candidate[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  // Obtener Job
  useEffect(() => {
    if (!jobParam) return;

    const fetchJob = async () => {
      try {
        const data = await getJobById(jobParam as string);
        setJob(data.data); // asumiendo que getJobById devuelve directamente el job
        console.log("Data cargado:", data.data);
        console.log("JSkills cargado:", data.data.skills);
      } catch (err) {
        console.error("Error al obtener la vacante:", err);
      }
    };

    fetchJob();
  }, [jobParam]);

  // Obtener candidatos (cuando se carga el job o cambia la página)
  useEffect(() => {
    if (!job) return;

    const getCandidatos = async () => {
      setLoading(true);

      console.log(job.skills);

      const skillsEjemplo = Array.isArray(job.skills)
        ? job.skills.slice(0, 5) // toma hasta 5 skills
        : [];

      const experiencia_years = job.experience_years;

      try {
        const { data, totalPages } = await fetchCandidateRecommendations(
          skillsEjemplo,
          String(experiencia_years),
          page
        );
        setCandidatos(data);
        setTotalPages(totalPages);
      } catch (err) {
        console.error("Error al obtener candidatos:", err);
      } finally {
        setLoading(false);
      }
    };

    getCandidatos();
  }, [job, page]);

  if (!jobParam) return null;

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="flex">
        <main className="flex-1 p-6">
          <div className="flex items-center gap-3 mb-6">
            <Brain className="w-6 h-6 text-orange-500" />
            <h1 className="text-white text-2xl font-semibold">
              Candidatos Recomendados por IA
            </h1>
            <Sparkles className="w-5 h-5 text-orange-500" />
          </div>

          <div className="space-y-6 mb-8">
            {loading ? (
              <p>Cargando candidatos...</p>
            ) : candidatos.length === 0 ? (
              <p>No hay candidatos para las skills seleccionadas</p>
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
                    jobId={jobParam}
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
                Anterior
              </button>
              <span className="px-4 py-2">
                {page} / {totalPages}
              </span>
              <button
                disabled={page === totalPages}
                onClick={() => setPage((prev) => prev + 1)}
                className="px-4 py-2 border rounded disabled:opacity-50"
              >
                Siguiente
              </button>
            </div>
          </div>

          <div className="bg-orange-500 rounded-lg p-6 text-center">
            <h2 className="text-white text-xl font-semibold mb-2">
              ¿Necesitas más candidatos?
            </h2>
            <p className="text-white text-sm opacity-90">
              La IA puede encontrar más perfiles que coincidan con tus
              requisitos
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
