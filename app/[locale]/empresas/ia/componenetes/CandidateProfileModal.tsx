"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  MapPin,
  Languages,
  Award,
  GraduationCap,
  TimerIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { agregarCandidatoAlPipeline, getCandidateById } from "@/utils/api.empresas/api.empresas.vacantes";

import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { Candidate } from "@/app/[locale]/talento/types/candidate";


interface CandidateProfileModalProps {
  isOpen: boolean;
  candidateId: string;
  onClose: () => void;
  jobId: string;
}

export function CandidateProfileModal({
  isOpen,
  onClose,
  candidateId,
  jobId
}: CandidateProfileModalProps) {
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen || !candidateId) return;

    const fetchCandidate = async () => {
      setLoading(true);
      try {
        const res = await getCandidateById(candidateId);
        console.log("Respuesta API:", res);
        setCandidate(res.data); // O res.data si tu API lo envuelve así
      } catch (error) {
        console.error("Error al obtener candidato:", error);
        setCandidate(null);
      } finally {
        setLoading(false);
      }
    };

    fetchCandidate();
  }, [isOpen, candidateId]);

    const handleAgregar = async (candidateId: string, jobId: string) => {
      const result = await agregarCandidatoAlPipeline(candidateId, jobId);
  
  
      if (result.success) {
        toast.success("Candidato agregado con éxito");
      } else {
        toast.error("Ocurrió un error");
      }
    };

  return (
    <Dialog open={isOpen} onOpenChange={onClose} >
      <DialogContent
        className="w-[60%]! max-w-full! max-h-[90vh] overflow-y-auto bg-slate-800 border-slate-600"
      >
        <DialogHeader className="flex  flex-row items-center justify-between">
          <DialogTitle className="text-white text-2xl font-semibold">
            Perfil del Candidato
          </DialogTitle>
        </DialogHeader>

        {loading ? (
          <div className="text-white py-8 text-center">
            Cargando datos del candidato...
          </div>
        ) : !candidate ? (
          <div className="text-red-400 py-8 text-center">
            No se pudo cargar el candidato.
          </div>
        ) : (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-2xl font-bold">
                  {candidate.full_name
                    .split(" ")
                    .map((n: string) => n[0])
                    .join("")
                    .slice(0, 2)}
                </span>
              </div>
              <div className="flex-1">
                <h2 className="text-white text-2xl font-bold mb-2">
                  {candidate.full_name
                    .split(" ")[0]}
                </h2>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-gray-300 text-lg">
                    {candidate.curriculum.title}
                  </span>
                  <Award className="w-4 h-4 text-orange-500" />
                </div>
              </div>
            </div>

            {/* Información Básica */}
            <Card className="bg-slate-700 border-slate-600">
              <CardContent className="p-6">
                <h3 className="text-white text-lg font-semibold mb-4">
                  Información Básica
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <div>
                      <span className="text-gray-400 text-sm">Ubicación</span>
                      <p className="text-white">{`${candidate.address.country}  ${candidate.address.state}`}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <TimerIcon className="w-5 h-5 text-gray-400" />
                    <div>
                      <span className="text-gray-400 text-sm">Experiencia</span>
                      <p className="text-green-400 font-medium">
                        {candidate.curriculum.experience_years || "N/A"}
                      </p>
                    </div>
                  </div>
                  {candidate.curriculum.languages?.length > 0 && (
                    <div className="flex items-center gap-3">
                      <Languages className="w-5 h-5 text-gray-400" />
                      <div>
                        <span className="text-gray-400 text-sm">Idiomas</span>
                        <p className="text-white">
                          {candidate.curriculum.languages[0].key ||
                            "No disponible"}{" "}
                          -{" "}
                          {candidate.curriculum.languages[0].value ||
                            "No especificado"}
                        </p>
                      </div>
                    </div>
                  )}
                  {/*  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-gray-400" />
                    <div>
                      <span className="text-gray-400 text-sm">Modalidad</span>
                      <p className="text-white">{candidate.mode || "No especificada"}</p>
                    </div>
                  </div> */}
                </div>
              </CardContent>
            </Card>

            {/* Descripcion
            <Card className="bg-slate-700 border-slate-600">
              <CardContent className="p-6">
                <h3 className="text-white text-lg font-semibold mb-4">
                  Descripcion
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  <div>
                    <p className="text-white ">
                      {candidate.curriculum.summary || "No hay descripcion"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card> */}

            {/* Habilidades */}
            <Card className="bg-slate-700 border-slate-600">
              <CardContent className="p-6">
                <h3 className="text-white text-lg font-semibold mb-4">
                  Habilidades Técnicas
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {candidate.curriculum.skills?.map(
                    (skill: string, index: number) => (
                      <Badge
                        key={index}
                        className="bg-orange-600 hover:bg-orange-700 text-white px-3 py-1"
                      >
                        {skill}
                      </Badge>
                    )
                  )}
                </div>
              </CardContent>
            </Card>
            {/* Experiencia Laboral  */}
            <Card className="bg-slate-700 border-slate-600">
              <CardContent className="p-6">
                <h3 className="text-white text-lg font-semibold mb-4">
                  Experiencia Laboral
                </h3>
                <div className="space-y-4">
                  {candidate.curriculum.experiences?.map(
                    (exp, index: number) => (
                      <div
                        key={index}
                        className="border-l-4 border-orange-500 pl-4"
                      >
                        <h4 className="text-white font-medium">{exp.title}</h4>
                        <p className="text-orange-500 text-sm">
                          {exp.company} • {new Date(exp.start_at).getFullYear()}{" "}
                          -{" "}
                          {exp.end_at
                            ? new Date(exp.end_at).getFullYear()
                            : "Actualidad"}
                        </p>
                        {exp.description && (
                          <p className="text-gray-300 text-sm mt-2">
                            {exp.description}
                          </p>
                        )}
                      </div>
                    )
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Educación */}
            <Card className="bg-slate-700 border-slate-600">
              <CardContent className="p-6">
                <h3 className="text-white text-lg font-semibold mb-4">
                  Educación
                </h3>
                <div className="space-y-4">
                  {candidate.curriculum.educations?.map(
                    (edu, index: number) => (
                      <div key={index} className="flex items-start gap-3">
                        <GraduationCap className="w-5 h-5 text-gray-400 mt-1" />
                        <div>
                          <h4 className="text-white font-medium">
                            {edu.title}
                          </h4>
                          <p className="text-gray-400 text-sm">
                            {edu.school} •{" "}
                            {new Date(edu.start_at).getFullYear()} -{" "}
                            {edu.end_at
                              ? new Date(edu.end_at).getFullYear()
                              : "Actualidad"}
                          </p>
                          {edu.description && (
                            <p className="text-gray-300 text-sm mt-1">
                              {edu.description}
                            </p>
                          )}
                        </div>
                      </div>
                    )
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
          <Button
            onClick={() => handleAgregar(candidateId, jobId)}
            className="flex-1 bg-orange-500 hover:bg-orange-600 text-white"
          >
            Agregar al pipeline
          </Button>
      </DialogContent>
    </Dialog>
  );
}
