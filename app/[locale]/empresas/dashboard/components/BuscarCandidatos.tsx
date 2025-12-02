"use client";

import type React from "react";

import { useEffect, useState } from "react";
import { MapPin, Clock, Lightbulb, X, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import ModalCandidato from "./ModalCandidato";
import { Candidate } from "@/app/[locale]/talento/types/candidate";


//  Logica
type FiltersPayload = {
  filters: {
    groups: {
      filters: {
        field: string;
        operator: string;
        value: string | number;
      }[];
      operator: string;
    }[];
  };
  page: number;
  page_size: number;
};

function buildFiltersPayload(
  skills: string[],
  experienceYears: number,
  page = 1,
  pageSize = 10
): FiltersPayload {
  const filters = [
    ...skills.map(
      (
        skill: string
      ): {
        field: string;
        operator: "contains" | "equals";
        value: string | number;
      } => ({
        field: "curriculum__skills",
        operator: "contains",
        value: skill,
      })
    ),
    {
      field: "curriculum__experience_years",
      operator: "equals",
      value: experienceYears,
    },
  ];

  return {
    filters: {
      groups: [
        {
          filters,
          operator: "and",
        },
      ],
    },
    page,
    page_size: pageSize,
  };
}

async function fetchRecommendedCandidates(
  skills: string[],
  experienceYears: number,
  page: number,
  pageSize: number
) {
  const payload = buildFiltersPayload(skills, experienceYears, page, pageSize);

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/candidates/recommendations`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }
  );

  if (!response.ok) {
    throw new Error("Error fetching recommendations");
  }

  const data = await response.json();
  return data; // Se espera que tenga { data: [], total: number }
}

// Componente Filtros
function FiltrosPanel({
  selectedSkills,
  setSelectedSkills,
  skillInput,
  setSkillInput,
  experienceYears,
  setExperienceYears,
  addSkill,
  removeSkill,
  handleKeyDown,
  setCurrentPage,
  setCandidates,
  className = "",
}: {
  selectedSkills: string[];
  setSelectedSkills: React.Dispatch<React.SetStateAction<string[]>>;
  skillInput: string;
  setSkillInput: React.Dispatch<React.SetStateAction<string>>;
  experienceYears: number;
  setExperienceYears: React.Dispatch<React.SetStateAction<number>>;
  addSkill: () => void;
  removeSkill: (skill: string) => void;
  handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  setCandidates: React.Dispatch<React.SetStateAction<[]>>;
  className?: string;
}) {
  const clearFilters = () => {
    setSelectedSkills([]);
    setSkillInput("");
    setExperienceYears(0);
    setCurrentPage(1);
    setCandidates([]);
  };

  return (
    <div
      className={`bg-slate-800 rounded-lg p-4 lg:p-6 border border-slate-700 ${className}`}
    >
      <h2 className="text-lg font-semibold text-white mb-6">Filtros</h2>

      {/* Input para agregar habilidades */}
      <div className="mb-6">
        <Label
          htmlFor="habilidades"
          className="text-sm font-medium text-gray-300 mb-2 block"
        >
          Habilidades
        </Label>
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Escribe una habilidad..."
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-slate-700 border border-slate-600 text-white rounded-md px-2 py-1.5 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
            <Button
              type="button"
              onClick={addSkill}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 whitespace-nowrap"
            >
              Agregar
            </Button>
          </div>

          {/* Lista de habilidades */}
          {selectedSkills.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {selectedSkills.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center bg-orange-500/20 text-orange-400 text-sm px-3 py-1 rounded-full border border-orange-500/30"
                >
                  {skill}
                  <button
                    onClick={() => removeSkill(skill)}
                    className="ml-2 hover:text-red-400 transition-colors"
                    type="button"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Años de experiencia */}
      <div className="mb-6">
        <Label
          htmlFor="experience"
          className="text-sm font-medium text-gray-300 mb-2 block"
        >
          Años de experiencia
        </Label>
        <Input
          type="number"
          id="experience"
          min={0}
          value={experienceYears}
          onChange={(e) => setExperienceYears(Number(e.target.value))}
          className="w-full bg-slate-700 border-slate-600 text-white placeholder:text-gray-400 focus:ring-orange-500 focus:border-orange-500"
          placeholder="0"
        />
      </div>

      {/* Botones */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="outline"
          onClick={clearFilters}
          className="text-orange-500 border-orange-500 hover:bg-orange-500/10 bg-transparent flex-1"
        >
          Limpiar filtros
        </Button>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white flex-1">
          Mostrar candidatos
        </Button>
      </div>
    </div>
  );
}

export default function CandidateFilter() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [experienceYears, setExperienceYears] = useState<number>(2);
  const [candidates, setCandidates] = useState<[]>([]);
  //const [sidebarOpen, setSidebarOpen] = useState(false)
  const [filtrosOpen, setFiltrosOpen] = useState(false);

  // Estados para paginación
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(9);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCandidates, setTotalCandidates] = useState(0);

  const addSkill = () => {
    const trimmed = skillInput.trim().toLowerCase();
    if (trimmed && !selectedSkills.includes(trimmed)) {
      setSelectedSkills((prev) => [...prev, trimmed]);
    }
    setSkillInput("");
  };

  const removeSkill = (skill: string) => {
    setSelectedSkills((prev) => prev.filter((s) => s !== skill));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  useEffect(() => {
    if (selectedSkills.length > 0) {
      fetchRecommendedCandidates(
        selectedSkills,
        experienceYears,
        currentPage,
        pageSize
      )
        .then((data) => {
          console.log(data);
          setCandidates(data.data);
          setTotalPages(data.meta.total_pages);
          setTotalCandidates(data.meta.total);
        })
        .catch(console.error);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSkills, experienceYears, currentPage]);

  // Resetear página al cambiar filtros
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedSkills, experienceYears]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-slate-900 flex">
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-700 py-8 lg:py-12">
          <div className="px-4 lg:px-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="mb-4 lg:mb-0">
                <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                  Encuentra a tu candidato ideal con el motor AI de Azkait
                </h1>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 px-4 lg:px-6 py-6 lg:py-8">
          <div className="flex flex-col xl:flex-row gap-6 lg:gap-8">
            {/* Desktop Filters */}
            <div className="hidden xl:block w-80 flex-shrink-0">
              <FiltrosPanel
                selectedSkills={selectedSkills}
                setSelectedSkills={setSelectedSkills}
                skillInput={skillInput}
                setSkillInput={setSkillInput}
                experienceYears={experienceYears}
                setExperienceYears={setExperienceYears}
                addSkill={addSkill}
                removeSkill={removeSkill}
                handleKeyDown={handleKeyDown}
                setCurrentPage={setCurrentPage}
                setCandidates={setCandidates}
              />
            </div>

            {/* Mobile Filter Button */}
            <div className="xl:hidden">
              <Sheet open={filtrosOpen} onOpenChange={setFiltrosOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full mb-6 text-orange-500 border-orange-500 bg-transparent"
                  >
                    <Filter className="w-4 h-4 mr-2" />
                    Filtros
                    {selectedSkills.length > 0 && (
                      <Badge className="ml-2 bg-orange-500 text-white">
                        {selectedSkills.length}
                      </Badge>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="left"
                  className="p-4 w-full sm:w-96 bg-slate-900 border-slate-700 overflow-y-auto"
                >
                  <FiltrosPanel
                    selectedSkills={selectedSkills}
                    setSelectedSkills={setSelectedSkills}
                    skillInput={skillInput}
                    setSkillInput={setSkillInput}
                    experienceYears={experienceYears}
                    setExperienceYears={setExperienceYears}
                    addSkill={addSkill}
                    removeSkill={removeSkill}
                    handleKeyDown={handleKeyDown}
                    setCurrentPage={setCurrentPage}
                    setCandidates={setCandidates}
                  />
                </SheetContent>
              </Sheet>
            </div>

            {/* Results */}
            <div className="flex-1 min-w-0">
              {/* Tip Alert */}
              <Alert className="mb-6 border-orange-500/30 bg-orange-500/10">
                <Lightbulb className="h-4 w-4 text-orange-500" />
                <AlertDescription className="text-orange-200">
                  <strong>Tip:</strong> Para obtener resultados más precisos,
                  añade una habilidad en los filtros
                </AlertDescription>
              </Alert>

              {/* Results Count */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-white">
                  {totalCandidates > 0
                    ? `${totalCandidates} Candidatos encontrados`
                    : ""}
                </h2>
              </div>

              {/* Candidate Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
                {candidates.length > 0
                  ? candidates.map((candidato: Candidate) => {
                      const habilidades =
                        candidato.curriculum?.skills || candidato.skills || [];
                      const tecnologias = habilidades.slice(0, 5);
                      const masHabilidades =
                        habilidades.length > 3 ? habilidades.length - 3 : 0;

                      return (
                        <Card
                          key={candidato.id}
                          className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors h-full"
                        >
                          <CardContent className="p-4 lg:p-6 flex flex-col h-full">
                            <div className="flex-1">
                              <div className="mb-4">
                                <h3 className="text-lg font-medium text-white mb-2 line-clamp-2">
                                  {candidato.full_name ||
                                    "Candidato sin nombre"}
                                </h3>
                                <div className="flex items-center space-x-2 mb-3">
                                  <span className="text-gray-300 font-medium text-sm">
                                    {candidato.title || "Sin rol"}
                                  </span>
                                </div>
                              </div>

                              {/* Technologies */}
                              <div className="flex flex-wrap gap-2 mb-4">
                                {tecnologias.map(
                                  (skill: string, index: number) => (
                                    <Badge
                                      key={index}
                                      variant="secondary"
                                      className="bg-orange-500/20 text-orange-400 hover:bg-orange-500/30 border-orange-500/30 text-xs"
                                    >
                                      {skill}
                                    </Badge>
                                  )
                                )}
                                {masHabilidades > 0 && (
                                  <span className="text-sm text-gray-400">
                                    +{masHabilidades}
                                  </span>
                                )}
                              </div>

                              {/* Details */}
                              <div className="space-y-2 text-sm text-gray-400">
                                <div className="flex items-center space-x-2">
                                  <MapPin className="w-4 h-4 flex-shrink-0" />
                                  <span className="truncate">
                                    {candidato.country && candidato.state
                                      ? `${candidato.country}, ${candidato.state}`
                                      : candidato.country
                                      ? candidato.country
                                      : candidato.state
                                      ? candidato.state
                                      : "Ubicación desconocida"}
                                  </span>
                                </div>
                                {candidato.years_experience && (
                                  <div className="flex items-center space-x-2">
                                    <Clock className="w-4 h-4 flex-shrink-0" />
                                    <span>
                                      {candidato.years_experience} años de
                                      experiencia
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Action Button */}
                            <div className="mt-4 pt-4 border-t border-slate-700">
                              <Button
                                onClick={openModal}
                                className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                              >
                                Ver perfil
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })
                  : // Empty state si no hay candidatos con filtro
                    !selectedSkills.length && (
                      <div className="text-center col-span-full">
                        <p className="text-gray-400">
                          Agrega filtros para buscar candidatos recomendados
                        </p>
                      </div>
                    )}
              </div>

              {/* Paginación */}
              {candidates.length > 0 && totalPages > 1 && (
                <div className="mt-6 flex justify-center items-center space-x-4">
                  <Button
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(prev - 1, 1))
                    }
                    disabled={currentPage === 1}
                    variant="outline"
                    className="border-orange-500 text-orange-500"
                  >
                    Anterior
                  </Button>

                  <span className="text-white">
                    Página {currentPage} de {totalPages}
                  </span>

                  <Button
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                    variant="outline"
                    className="border-orange-500 text-orange-500"
                  >
                    Siguiente
                  </Button>
                </div>
              )}

              {isModalOpen && (
                <ModalCandidato isOpen={isModalOpen} onClose={closeModal} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
