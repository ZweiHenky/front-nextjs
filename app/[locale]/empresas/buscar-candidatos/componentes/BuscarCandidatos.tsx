"use client";

import type React from "react";

import { useEffect, useState } from "react";
import { Lightbulb, X, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { CandidateCard } from "./CandidateCard";
import ModalCandidato from "../../dashboard/components/ModalCandidato";

import api from "../../zustand/interceptor";
import { Candidate } from "@/app/[locale]/talento/types/candidate";
import { esLandingCompany } from "@/translate/es/landingCompany";
import { useTranslate } from "@/hooks/useTranslate";

const dictionaries = {
  es: esLandingCompany
}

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
    ...skills.map((skill) => ({
      field: "curriculum__skills",
      operator: "contains",
      value: skill,
    })),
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

  try {
    const response = await api.post(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/candidates/recommendations`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data; // Se espera que tenga { data: [], total: number }
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    throw new Error("Error fetching recommendations");
  }
}




// Componente Filtros
function FiltrosPanel({
  selectedSkills,
  setSelectedSkills,
  skillInput,
  setSkillInput,
  setRawExperience,
  setExperienceYears,
  rawExperience,
  addSkill,
  removeSkill,
  handleKeyDown,
  setCurrentPage,
  setCandidates,
  setTotalCandidates,
  className = "",
}: {
  selectedSkills: string[];
  setSelectedSkills: React.Dispatch<React.SetStateAction<string[]>>;
  skillInput: string;
  setSkillInput: React.Dispatch<React.SetStateAction<string>>;
  experienceYears: number;
  setExperienceYears: React.Dispatch<React.SetStateAction<number>>;
  setRawExperience: React.Dispatch<React.SetStateAction<number>>;
  rawExperience: number;

  addSkill: () => void;
  removeSkill: (skill: string) => void;
  handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  setCandidates: React.Dispatch<React.SetStateAction<[]>>;
  setTotalCandidates: React.Dispatch<React.SetStateAction<number>>;
  totalCandidates: number;
  className?: string;
}) {
  const clearFilters = () => {
    setSelectedSkills([]);
    setSkillInput("");
    setExperienceYears(0);
    setRawExperience(0); // Resetea el valor del slider
    setCurrentPage(1);
    setCandidates([]);
    setTotalCandidates(0);
    
  };

  const {locale, getDictionary} = useTranslate(dictionaries)
  const {searchCandidate} = getDictionary(locale)
  const { filter } = searchCandidate

  return (
    <div
      className={`bg-slate-800 rounded-lg p-4 lg:p-6 border border-slate-700 ${className}`}
    >
      <h2 className="text-lg font-semibold text-white mb-6">{filter.title}</h2>

      {/* Input para agregar habilidades */}
      <div className="mb-6">
        <Label
          htmlFor="habilidades"
          className="text-sm font-medium text-gray-300 mb-2 block"
        >
          {filter.fields.skills.title}
        </Label>
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder={filter.fields.skills.placeholder}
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
              {filter.fields.skills.button}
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
          {filter.fields.experience.title}: <span className="text-orange-400">{rawExperience}</span>
        </Label>
      <input
  type="range"
  id="experience"
  min={0}
  max={30}
  step={1}
  value={rawExperience}
  onChange={(e) => setRawExperience(Number(e.target.value))}
  className="custom-slider w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer"
/>
      </div>
      {/* Botones */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="outline"
          onClick={clearFilters}
          className="text-orange-500 border-orange-500 hover:bg-orange-500/10 bg-transparent flex-1"
        >
          {filter.buttonClear}
        </Button>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white flex-1">
          {filter.buttonSearch}
        </Button>
      </div>
    </div>
  );
}

export default function CandidateFilter() {

  const {locale, getDictionary} = useTranslate(dictionaries)
  const {searchCandidate} = getDictionary(locale)
  const {title, filter, tip, messageVoid, messageLoading, buttonNext, buttonPrevious, foundCandidates} = searchCandidate

  const [rawExperience, setRawExperience] = useState<number>(0); // valor inmediato del slider
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [experienceYears, setExperienceYears] = useState<number>(0);
  const [candidates, setCandidates] = useState<[]>([]);
  const [filtrosOpen, setFiltrosOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(9);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCandidates, setTotalCandidates] = useState(0);
  const [loadingSearch, setLoadingSearch] = useState(false);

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
    setLoadingSearch(true); // 👈 lo activas aquí
    fetchRecommendedCandidates(
      selectedSkills,
      experienceYears,
      currentPage,
      pageSize
    )
      .then((data) => {
        setCandidates(data.data);
        setTotalPages(data.meta.total_pages);
        setTotalCandidates(data.meta.total);
      })
      .catch(console.error)
      .finally(() => setLoadingSearch(false)); // 👈 y aquí lo desactivas
  }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSkills, experienceYears, currentPage]);

  // Resetear página al cambiar filtros
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedSkills, experienceYears]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  // const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

   // Debounce con delay de 400ms (ajustable), es un delay para evitar que el estado se actualice inmediatamente
  // y así evitar múltiples llamadas a la API al mover el slider rápidamente.
  useEffect(() => {
    const handler = setTimeout(() => {
      setExperienceYears(rawExperience);
    }, 400);

    return () => {
      clearTimeout(handler);
    };
  }, [rawExperience]);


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
                  {title}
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
                setRawExperience={setRawExperience}
                rawExperience={rawExperience}
                setExperienceYears={setExperienceYears}
                addSkill={addSkill}
                removeSkill={removeSkill}
                handleKeyDown={handleKeyDown}
                setCurrentPage={setCurrentPage}
                setCandidates={setCandidates}
                setTotalCandidates={setTotalCandidates}
                totalCandidates={totalCandidates}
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
                    {filter.title}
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
                    setRawExperience={setRawExperience}
                    rawExperience={rawExperience}
                    setExperienceYears={setExperienceYears}
                    addSkill={addSkill}
                    removeSkill={removeSkill}
                    handleKeyDown={handleKeyDown}
                    setCurrentPage={setCurrentPage}
                    setCandidates={setCandidates}
                    setTotalCandidates={setTotalCandidates}
                    totalCandidates={totalCandidates}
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
                  <strong>{tip.title}:</strong> {tip.message}
                </AlertDescription>
              </Alert>

              {loadingSearch && (
                <div className="text-center my-10">
                  <p className="text-gray-400">{messageLoading}</p>
                </div>
              )}


              {/* Results Count */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-white">
                  {totalCandidates > 0
                    ? `${totalCandidates} ${foundCandidates}`
                    : ""}
                </h2>
              </div>

              {/* Candidate Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
                {candidates.length > 0 ? (
                  candidates.map((candidato: Candidate, key: number) => {
                    const habilidades =
                      candidato.curriculum?.skills || candidato.skills || [];
                    const tecnologias = habilidades.slice(0, 5);
                    const masHabilidades =
                      habilidades.length > 3 ? habilidades.length - 3 : 0;

                    return (
                      <CandidateCard
                        key={key}
                        name={candidato.full_name || "Nombre no disponible"}
                        title={candidato.title || "Título no disponible"}
                        skills={tecnologias}
                        additionalSkills={masHabilidades}
                        country={candidato.country || "País desconocido"}
                        state={candidato.state || ""}
                        candidatoId={candidato.id}
                      // jobId={jobParam}
                      />
                    );
                  })
                ) : !selectedSkills.length ? (
                  <div className="text-center col-span-full">
                    <p className="text-gray-400">
                      {messageVoid}
                    </p>
                  </div>
                ) : null}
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
                    {buttonPrevious}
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
                    {buttonNext}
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
