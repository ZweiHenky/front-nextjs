import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Languages } from "lucide-react"
import { agregarCandidatoAlPipeline } from "@/utils/api.empresas/api.empresas.vacantes"
import { CandidateProfileModal } from "./CandidateProfileModal"
import { useEffect, useState } from "react"
import toast, { Toaster } from 'react-hot-toast';
import { getCompanyCounter, incrementCompanyViews } from "@/utils/api.empresas/recomendatos.manual/api.empresas.recomendados"
import AzkaitModalNoViews from "./NoVisualizaciones"
import { useSessionStore } from "../../zustand/session"

interface CandidateCardProps {
    name: string
    title: string
    skills: string[]
    additionalSkills: number
    country: string
    state: string
    language?: string
    languageLevel?: string
    candidatoId: string
    jobId: string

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
    jobId,

}: CandidateCardProps) {



    const handleAgregar = async (candidateId: string, jobId: string) => {
        const result = await agregarCandidatoAlPipeline(candidateId, jobId);


        console.log(candidatoId, jobId);

        if (result.success) {
            toast.success("Candidato agregado con éxito");
            console.log("Resultado:", result.data);
        } else {
            toast.error("Ocurrió un error");
            console.error("Error:", result.error);
        }
    };



    const [isModalOpen, setIsModalOpen] = useState(false);
    const id = useSessionStore((state) => state.idCompany);
    const storedCompanyId = id || null;

    useEffect(() => {
        const fetchCounter = async () => {
            try {
                const result = await getCompanyCounter(Number(storedCompanyId));
                // setCounter(result);
                console.log("Contador de vistas:", result);
            } catch {
                toast.error("Error al obtener el contador:");
            }
        };

        fetchCounter();
    }, []);



    const handleViewProfile = async () => {
        try {
            const response = await incrementCompanyViews(Number(storedCompanyId));
            console.log("Vista:", response);
        } catch {
            toast.error("No se pudo registrar la vista");

        }
    };

    const [modalNegative, setModalNegative] = useState(false);

    const handleClick = async () => {
        try {
            await handleViewProfile(); // Incrementa la vista
            const updatedCounter = await getCompanyCounter(Number(storedCompanyId)); // Obtiene el nuevo contador
            //  setCounter(updatedCounter); // Actualiza el estado

            if (updatedCounter < 6) {
                setIsModalOpen(true);
            } else {
                setModalNegative(true);
            }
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
                    <h3 className="text-white text-xl font-semibold mb-2">{name}</h3>
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-gray-300 text-sm">{title}</span>
                    </div>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {skills.map((skill, index) => (
                            <Badge key={index} className="bg-orange-600 hover:bg-orange-700 text-white">
                                {skill}
                            </Badge>
                        ))}
                        {additionalSkills > 0 && (
                            <Badge className="bg-gray-600 hover:bg-gray-700 text-white">+{additionalSkills}</Badge>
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
                        Ver perfil
                    </Button>
                    <Button
                        onClick={() => handleAgregar(candidatoId, jobId)}
                        className="flex-1 bg-orange-500 hover:bg-orange-600 text-white"
                    >
                        Agregar al pipeline
                    </Button>
                </div>
                <CandidateProfileModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    candidateId={candidatoId}
                />

                {modalNegative && (
                    <AzkaitModalNoViews isOpen={modalNegative} onClose={() => setModalNegative(false)} />
                )}

            </CardContent>
        </Card>
    )
}
