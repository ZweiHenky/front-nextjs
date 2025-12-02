import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Languages } from "lucide-react";

import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { CandidateProfileModal } from "./CandidateProfileModal";
import {
  incrementCompanyViews,
} from "@/utils/api.empresas/recomendatos.manual/api.empresas.recomendados";
// import AzkaitModalNoViews from "./NoVisualizaciones";

import { useSessionStore } from "../../zustand/session";
import { getPublishedJobsByCompany } from "@/utils/api.empresas/api.empresas.vacantes";
import { Curriculum } from "@/app/[locale]/talento/types/candidate";
import { esLandingCompany } from "@/translate/es/landingCompany";
import { useTranslate } from "@/hooks/useTranslate";

const dictionaries = {
  es: esLandingCompany.searchCandidate
}

interface CandidateCardProps {
  name: string;
  title: string;
  skills: string[];
  additionalSkills: number;
  country: string;
  state: string;
  language?: string;
  languageLevel?: string;
  candidatoId: string;
  curriculum?: Curriculum;
}

export function CandidateCard({
  name,
  title,
  skills,
  additionalSkills,
  country,
  state,
  language,
  languageLevel,
  candidatoId,
}: CandidateCardProps) {

  const {locale, getDictionary} = useTranslate(dictionaries)
  const {buttonSee} = getDictionary(locale)

  const [isModalOpen, setIsModalOpen] = useState(false);

  // useEffect(() => {
  //   const fetchCounter = async () => {
  //     try {
  //       const result = await getCompanyCounter(Number(storedCompanyId));
       
  //       console.log("Contador de vistas:", result);
  //     } catch {
  //       toast.error("Error al obtener el contador:");
  //     }
  //   };
  //   fetchCounter();
  // }, []);
  const [publishedJobId, setPublishedJobId] = useState<string | null>(null);
  const {company_id} = useSessionStore();




  // Obtener companyId del sessionStorage
  useEffect(() => {
      if (company_id) {
        fetchPublishedJob(company_id!);
      }
    
  }, [company_id]);
  
  // Obtener el primer trabajo publicado de la compañía
  const fetchPublishedJob = async (company_id: number) => {
    try {
      const response = await getPublishedJobsByCompany(company_id);
      const firstJob = response.data[0];
      if (firstJob?.id) {
        setPublishedJobId(firstJob.id);
      }
    } catch {
      toast.error("Error al obtener trabajos:");
    } 
  };

  const handleViewProfile = async () => {
    try {
      const response = await incrementCompanyViews(Number(company_id));
      console.log("Vista:", response);
    } catch {
      toast.error("No se pudo registrar la vista");
    }
  };

  // const [modalNegative, setModalNegative] = useState(false);

  const handleClick = async () => {
    try {
      await handleViewProfile(); // Incrementa la vista
      // const updatedCounter = await getCompanyCounter(Number(storedCompanyId)); // Obtiene el nuevo contador

      // if (updatedCounter < 6) {
        setIsModalOpen(true);
      // } else {
      //   setModalNegative(true);
      // }
    } catch {
      toast.error("Error al verificar el contador");
    }
  };



  return (
    <Card className="bg-slate-700 border-slate-600 hover:bg-slate-650 transition-colors">
      <Toaster position="top-right" />
      <CardContent className="p-6">
        {/* Header */}
        <div className="mb-4">
          <h3 className="text-white text-xl font-semibold mb-2">{name.split(" ")[0]}</h3>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-gray-300 text-sm">{title}</span>
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-2 mb-4">
            {skills.map((skill, index) => (
              <Badge
                key={index}
                className="bg-orange-600 hover:bg-orange-700 text-white"
              >
                {skill}
              </Badge>
            ))}
            {additionalSkills > 0 && (
              <Badge className="bg-gray-600 hover:bg-gray-700 text-white">
                +{additionalSkills}
              </Badge>
            )}
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Location */}
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="text-gray-300 text-sm">{`${country}, ${state}`}</span>
          </div>

          {/* Language (if provided) */}
          {language && (
            <div className="flex items-center gap-2">
              <Languages className="w-4 h-4 text-gray-400" />
              <span className="text-gray-300 text-sm">{language}</span>
              <span className="text-gray-400 text-sm">{languageLevel}</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={handleClick}
            variant="outline"
            className="flex-1 border-slate-500 text-gray-300 hover:text-white hover:bg-slate-600 bg-transparent"
          >
            {buttonSee}
          </Button>
       
        </div>
        <CandidateProfileModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          candidateId={candidatoId}
          jobId={publishedJobId}
        />
        {/* {modalNegative && (
          <AzkaitModalNoViews
            isOpen={modalNegative}
            onClose={() => setModalNegative(false)}
          />
        )} */}
      </CardContent>
    </Card>
  );
}
