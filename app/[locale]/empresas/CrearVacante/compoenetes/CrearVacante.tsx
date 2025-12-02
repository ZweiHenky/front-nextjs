"use client";

import { Building2, MapPin, DollarSign, Clock, Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import AzkaitModal from "../compoenetes/ModalVacanteCreada";

import { Toaster, toast } from "react-hot-toast";
import { createJob } from "@/utils/api.empresas/recomendatos.manual/api.empresas.recomendados";
import { getCompanyJobCount } from "@/utils/api.empresas/api.empresas.vacantes";
import AzkaitModalNoVacante from "./ModalNoVacantes";
import { useSessionStore } from "../../zustand/session";
import { esLandingCompany } from "@/translate/es/landingCompany";
import { useTranslate } from "@/hooks/useTranslate";

const directories = {
  es:esLandingCompany   
}

export default function CrearVacante() {

  const {locale, getDictionary} = useTranslate(directories)
  const {createJob:createJobText} = getDictionary(locale)

  const {title, subtitle, basicInfo, location, modality, contract, button, approvalProcess} = createJobText

  const [showModalAlert, setShowModalAlert] = useState(false);
  const {company_id, emailCompany, idCompany} = useSessionStore()
  const [errorSalaryMax, setErrorSalaryMax] = useState(false);
  const [jobCount, setJobCount] = useState<number | null>(null);

  useEffect(() => {
    const fetchJobCount = async () => {
      const count = await getCompanyJobCount(Number(company_id));
      setJobCount(count);
    };

    fetchJobCount();
  }, [jobCount]);

  useEffect(() => {
    if (jobCount && jobCount > 0) {
      setShowModalAlert(true);
    }
  }, [jobCount]);

 
  const [showModal, setShowModal] = useState(false);
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState("");
  const [formData, setFormData] = useState({
    general_info: {
      basic_info: {
        title: "",
        description: "",
        experience_years: 0,
        slots: 0,
        skills: [] as string[],
        requirements: "",
        department_id: "",
        education_type_id: "",
        department_profile_id: "",
      },
      location: {
        work_modality: "",
        address: {
          country: "",
          city: "",
          state: "",
          postal_code: "",
          address: "",
        },
        location_id: "654d5c1df58eb773b104d826",
      },
      contract_info: {
        occupation: "",
        salary_periodicity: "",
        salary_min: { amount: 0, currency: "MXN" },
        salary_max: { amount: 0, currency: "MXN" },
        contract_type_id: "",
      },
      management: {
        external_id: `${emailCompany}`,
      },
      custom_fields: [
        {
          type: "single_choice",
          value: "Azkait_Plataforma",
          question_id: "652e9d7209513732220e8a22",
        },
        {
          type: "multiple_choice",
          value: ["2025"],
          question_id: "65df3d3df2c6dbbbce09c862",
        },
        {
          type: "multiple_choice",
          question_id: "652ec1f41f1ba29a2b03b519",
          value: ["Plataforma Azkait"],
        },
        {
          type: "multiple_choice",
          question_id: "652ebdd42e9eaf0cf50c1db2",
          value: ["Jocelyn Jimenez"],
        },
      ],
    },
    apply_form: {
      preferences: {
        email_visibility: "required",
        linkedin_url_visibility: "required",
        phone_visibility: "required",
        cover_letter_visibility: "required",
        cv_visibility: "required",
        picture_visibility: "required",
        location_visibility: "optional",
        gender_visibility: "hidden",
        birthday_visibility: "hidden",
      },
      config: {
        display_on_careers: false,
        show_location: true,
        show_salary: true,
        show_contract_type: false,
        show_sharing_bar: false,
        show_minimum_education: true,
      },
      applies_until: "2099-07-31T18:00:00+00:00",
    },
    id: Number(idCompany),
  });


  // Agregar skill
  const addSkill = () => {
    const skill = newSkill.trim();
    if (skill && !skills.includes(skill)) {
      const updatedSkills = [...skills, skill];
      setSkills(updatedSkills);
      setFormData((prev) => ({
        ...prev,
        general_info: {
          ...prev.general_info,
          basic_info: {
            ...prev.general_info.basic_info,
            skills: updatedSkills,
          },
        },
      }));
    }
    setNewSkill("");
  };

  const handleInputChange = (key: string, value: string) => {
    if (key === "modalidadTrabajo") {
      setFormData((prev) => ({
        ...prev,
        general_info: {
          ...prev.general_info,
          location: {
            ...prev.general_info.location,
            work_modality: value,
          },
        },
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (errorSalaryMax) {
      return
    }

    if(formData.general_info.basic_info.requirements.length < 100 || formData.general_info.basic_info.description.length < 100){
      return
    }

    try {
      const result = await createJob(formData);

      if (!result.id_job) {
        toast.error(`No se pudo crear la vacante, ${JSON.stringify(result)}`);
        return;
      }

      console.log("Respuesta API:", result);
      setShowModal(true);
    } catch (error) {
      console.error("Error al enviar:", error);
      toast.error("Error inesperado al crear la vacante.");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    const updatedSkills = skills.filter((skill) => skill !== skillToRemove);
    setSkills(updatedSkills);
    setFormData((prev) => ({
      ...prev,
      general_info: {
        ...prev.general_info,
        basic_info: {
          ...prev.general_info.basic_info,
          skills: updatedSkills,
        },
      },
    }));
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  const [perfilesDisponibles, setPerfilesDisponibles] = useState<
    { label: string; value: string }[]
  >([]);

  const perfilesPorDepartamento: Record<
    string,
    { label: string; value: string }[]
  > = {
    "6525804e19774e7e82062b7c": [
      { label: "Business Analytics", value: "6525804e19774e7e82062b81" },
      { label: "Design Thinking", value: "6525804e19774e7e82062b80" },
      { label: "Innovation Director", value: "6525804e19774e7e82062b7f" },
      { label: "Scrum Master", value: "6525804e19774e7e82062b7e" },
      { label: "Data Science", value: "6525804e19774e7e82062b7d" },
    ],
    "6525804e19774e7e82062b78": [
      { label: "UX/UI Manager", value: "6525804e19774e7e82062b7b" },
      { label: "DevOps", value: "6525804e19774e7e82062b7a" },
      { label: "Infraestructura y Soporte", value: "686850ed299d93d3b902af7a" },
      {
        label: "Especialistas en Plataformas",
        value: "686850d0e732abc9c20e2ea8",
      },
      {
        label: "Inteligencia Artificial y Machine Learning",
        value: "686850b5e6e44eacbd0d985c",
      },
      {
        label: "ERP / Sistemas Empresariales",
        value: "6868509bccb104b87d057892",
      },
      { label: "QA / Testing", value: "6868508da5413f24f00b2625" },
      { label: "Ciberseguridad", value: "6868507eb6a50e3f2d07156e" },
      {
        label: "Gestión de Proyectos y Procesos",
        value: "686850705562c73f2d0fea98",
      },
      { label: "Bases de Datos", value: "68684f92e732abc9c20e2e96" },
    ],
    "6525804e19774e7e82062b73": [
      {
        label: "Head of Customer Experience",
        value: "6525804e19774e7e82062b77",
      },
      { label: "Sales Account Manager", value: "6525804e19774e7e82062b76" },
      { label: "Customer Intelligence", value: "6525804e19774e7e82062b75" },
      { label: "Business Intelligence", value: "6525804e19774e7e82062b74" },
    ],
    "6525804e19774e7e82062b6d": [
      { label: "Content Manager", value: "6525804e19774e7e82062b72" },
      { label: "Social Media Manager", value: "6525804e19774e7e82062b71" },
      { label: "Head of Communications", value: "6525804e19774e7e82062b70" },
      { label: "Social Ads Manager", value: "6525804e19774e7e82062b6f" },
      { label: "SEO Manager", value: "6525804e19774e7e82062b6e" },
    ],
    "6525804e19774e7e82062b67": [
      { label: "Trafficker", value: "6525804e19774e7e82062b6c" },
      { label: "Media Buye", value: "6525804e19774e7e82062b6b" },
      { label: "Marketing Manager", value: "6525804e19774e7e82062b6a" },
      { label: "Digital Account Manager", value: "6525804e19774e7e82062b69" },
      {
        label: "Programmatic Demand Manager",
        value: "6525804e19774e7e82062b68",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-800 text-white">
      <Toaster />
      <form onSubmit={handleSubmit}>
        <div className="flex">
          {/* Main Content */}
          <main className="flex-1 p-8">
            <div className="max-w-7xl mx-auto">
              {/* Header */}
              <div className="flex items-center space-x-4 mb-8">
                <div>
                  <h1 className="text-3xl font-bold text-white">
                    {title}
                  </h1>
                  <p className="text-slate-400 mt-1">
                    {subtitle}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Form Section */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Información Básica */}
                  <Card className="bg-slate-700 border-slate-600">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center space-x-2">
                        <Building2 className="h-5 w-5 text-orange-500" />
                        <span>{basicInfo.title}</span>
                      </CardTitle>
                      <p className="text-slate-400 text-sm">
                        {basicInfo.subtitle}
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-2">
                        <Label
                          htmlFor="tituloProfesional"
                          className="text-slate-300"
                        >
                          {basicInfo.fields.titleProfesion.label}{" "}
                          <span className="text-red-400">*</span>
                        </Label>
                        <Input
                          id="tituloProfesional"
                          placeholder={basicInfo.fields.titleProfesion.placeholder}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              general_info: {
                                ...prev.general_info,
                                basic_info: {
                                  ...prev.general_info.basic_info,
                                  title: e.target.value,
                                },
                              },
                            }))
                          }
                          className="bg-slate-600 border-slate-500 text-white placeholder:text-slate-400"
                        />
                      </div>

                      {/* Departamento y Perfil */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-slate-300">
                            {basicInfo.fields.departments.label} <span className="text-red-400">*</span>
                          </Label>
                          <Select
                            onValueChange={(value) => {
                              setFormData((prev) => ({
                                ...prev,
                                general_info: {
                                  ...prev.general_info,
                                  basic_info: {
                                    ...prev.general_info.basic_info,
                                    department_id: value,
                                  },
                                },
                              }));
                              // Actualiza los perfiles disponibles según el departamento
                              setPerfilesDisponibles(
                                perfilesPorDepartamento[value] || []
                              );
                            }}
                          >
                            <SelectTrigger className="bg-slate-600 border-slate-500 text-white [&[data-placeholder]>span]:text-white w-full">
                              <SelectValue placeholder={basicInfo.fields.departments.placeholder} />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-600 border-slate-500 text-white">
                              <SelectItem value="6525804e19774e7e82062b7c">
                                Innovación
                              </SelectItem>
                              <SelectItem value="6525804e19774e7e82062b78">
                                Tecnología
                              </SelectItem>
                              <SelectItem value="6525804e19774e7e82062b73">
                                Sales and Channels
                              </SelectItem>
                              <SelectItem value="6525804e19774e7e82062b6d">
                                Comunicación
                              </SelectItem>
                              <SelectItem value="6525804e19774e7e82062b67">
                                Marketing
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        
                        </div>
                        <div className="space-y-2">
                          <Label className="text-white">
                            {basicInfo.fields.profile.label} <span className="text-red-400">*</span>
                          </Label>
                          <Select
                            onValueChange={(value) =>
                              setFormData((prev) => ({
                                ...prev,
                                general_info: {
                                  ...prev.general_info,
                                  basic_info: {
                                    ...prev.general_info.basic_info,
                                    department_profile_id: value,
                                  },
                                },
                              }))
                            }
                            disabled={perfilesDisponibles.length === 0}
                          >
                            <SelectTrigger className="bg-slate-600 border-slate-500 text-white [&[data-placeholder]>span]:text-white w-full">
                              <SelectValue
                                
                                placeholder={
                                  perfilesDisponibles.length
                                    ? basicInfo.fields.profile.placeholder
                                    : basicInfo.fields.departments.placeholder
                                }
                              />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-600 border-slate-500 text-white">
                              {perfilesDisponibles.map((perfil) => (
                                <SelectItem
                                  key={perfil.value}
                                  value={perfil.value}
                                >
                                  {perfil.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Años de Experiencia */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="anosExperiencia"
                          className="text-slate-300"
                        >
                          {basicInfo.fields.experience.label}{" "}
                          <span className="text-red-400">*</span>
                        </Label>
                        <Input
                          id="anosExperiencia"
                          placeholder={basicInfo.fields.experience.placeholder}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              general_info: {
                                ...prev.general_info,
                                basic_info: {
                                  ...prev.general_info.basic_info,
                                  experience_years: parseInt(e.target.value),
                                },
                              },
                            }))
                          }
                          className="bg-slate-600 border-slate-500 text-white placeholder:text-slate-400"
                        />
                      </div>

                      {/* Skills */}
                      <div className="space-y-2">
                        <Label className="text-slate-300">
                          {basicInfo.fields.skills.label} <span className="text-red-400">*</span>
                        </Label>
                        <div className="flex space-x-2">
                          <Input
                            placeholder={basicInfo.fields.skills.placeholder}
                            value={newSkill}
                            onChange={(e) => setNewSkill(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="bg-slate-600 border-slate-500 text-white placeholder:text-slate-400 flex-1"
                          />
                        </div>
                        {skills.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-3">
                            {skills.map((skill, index) => (
                              <Badge
                                key={index}
                                variant="secondary"
                                className="bg-slate-600 text-white hover:bg-slate-500 cursor-pointer"
                                onClick={() => removeSkill(skill)}
                              >
                                {skill}
                                <X className="h-3 w-3 ml-1" />
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Requisitos */}
                      <div className="space-y-2">
                        <Label className="text-slate-300">
                          {basicInfo.fields.requirements.label} <span className="text-red-400">*</span>
                        </Label>
                        <div className="bg-slate-600 border border-slate-500 rounded-lg">
                          <Textarea
                            placeholder={basicInfo.fields.requirements.placeholder}
                            className="bg-transparent border-0 text-white placeholder:text-slate-400 min-h-[120px] resize-none focus:ring-0"
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                general_info: {
                                  ...prev.general_info,
                                  basic_info: {
                                    ...prev.general_info.basic_info,
                                    requirements: e.target.value,
                                  },
                                },
                              }))
                            }
                          />
                          {
                            formData.general_info.basic_info.requirements.length >= 0 &&
                            formData.general_info.basic_info.requirements.length < 100 && (
                              <p className="text-red-400 text-sm mt-1 px-1">{basicInfo.fields.requirements.messageError} {formData.general_info.basic_info.requirements.length}</p>
                            )
                          }
                        </div>
                      </div>

                      {/* Descripcion */}
                      <div className="space-y-2">
                        <Label className="text-slate-300">
                          {basicInfo.fields.description.label}<span className="text-red-400">*</span>
                        </Label>
                        <div className="bg-slate-600 border border-slate-500 rounded-lg">
                          <Textarea
                            placeholder={basicInfo.fields.description.placeholder}
                            className="bg-transparent border-0 text-white placeholder:text-slate-400 min-h-[120px] resize-none focus:ring-0"
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                general_info: {
                                  ...prev.general_info,
                                  basic_info: {
                                    ...prev.general_info.basic_info,
                                    description: e.target.value,
                                  },
                                },
                              }))
                            }
                          />
                          {
                            formData.general_info.basic_info.description.length >= 0 &&
                            formData.general_info.basic_info.description.length < 100 && (
                              <p className="text-red-400 text-sm mt-1 px-1">{basicInfo.fields.description.messageError} {formData.general_info.basic_info.description.length}</p>
                            )
                          }
                        </div>
                      </div>

                      {/* Número de vacantes y Educación */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label
                            htmlFor="numeroVacantes"
                            className="text-slate-300"
                          >
                            {basicInfo.fields.numberVacants.label}{" "}
                            <span className="text-red-400">*</span>
                          </Label>
                          <Input
                            id="numeroVacantes"
                            type="number"
                            min="1"
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                general_info: {
                                  ...prev.general_info,
                                  basic_info: {
                                    ...prev.general_info.basic_info,
                                    slots: parseInt(e.target.value),
                                  },
                                },
                              }))
                            }
                            className="bg-slate-600 border-slate-500 text-white"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-slate-300">
                            {basicInfo.fields.education.label}{" "}
                            <span className="text-red-400">*</span>
                          </Label>
                          <Select
                            onValueChange={(value) =>
                              setFormData((prev) => ({
                                ...prev,
                                general_info: {
                                  ...prev.general_info,
                                  basic_info: {
                                    ...prev.general_info.basic_info,
                                    education_type_id: value,
                                  },
                                },
                              }))
                            }
                          >
                            <SelectTrigger className="bg-slate-600 border-slate-500 text-white [&[data-placeholder]>span]:text-white w-full">
                              <SelectValue placeholder={basicInfo.fields.education.placeholder} />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-600 border-slate-500 text-white">
                              <SelectItem value="66150677483da1e87e5351f3">
                                Sin estudios
                              </SelectItem>
                              <SelectItem value="66150677483da1e87e5351f4">
                                Educación Secundaria Obligatoria
                              </SelectItem>
                              <SelectItem value="66150677483da1e87e5351f5">
                                Bachillerato
                              </SelectItem>
                              <SelectItem value="66150677483da1e87e5351f6">
                                Licenciatura
                              </SelectItem>
                              <SelectItem value="66150677483da1e87e5351f7">
                                Ciclo Formativo Grado Medio
                              </SelectItem>
                              <SelectItem value="66150677483da1e87e5351f8">
                                Ciclo Formativo Grado Superior
                              </SelectItem>
                              <SelectItem value="66150677483da1e87e5351f9">
                                Grado
                              </SelectItem>
                              <SelectItem value="66150677483da1e87e5351fa">
                                Diplomatura
                              </SelectItem>
                              <SelectItem value="66150677483da1e87e5351fb">
                                Ingeniería Técnica
                              </SelectItem>
                              <SelectItem value="66150677483da1e87e5351fc">
                                Ingeniería Superior
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Ubicación y modalidad */}
                  <Card className="bg-slate-700 border-slate-600">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center space-x-2">
                        <MapPin className="h-5 w-5 text-orange-500" />
                        <span>{location.title} </span>
                      </CardTitle>
                      <p className="text-slate-400 text-sm">
                        {location.description}
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* País, Ciudad, Código Postal */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="pais" className="text-slate-300">
                            {location.fields.country.label} <span className="text-red-400">*</span>
                          </Label>
                          <Select
                            onValueChange={(value) =>
                              setFormData((prev) => ({
                                ...prev,
                                general_info: {
                                  ...prev.general_info,
                                  location: {
                                    ...prev.general_info.location,
                                    address: {
                                      ...prev.general_info.location.address,
                                      country: value,
                                    },
                                  },
                                },
                              }))
                            }
                            value={formData.general_info.location.address.country || ""}
                          >
                            <SelectTrigger
                              id="pais"
                              className="bg-slate-600 border-slate-500 text-white [&[data-placeholder]>span]:text-white w-full"
                            >
                              <SelectValue placeholder={location.fields.country.placeholder} />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-700 text-white border-slate-500">
                              <SelectItem value="AR">Argentina</SelectItem>
                              <SelectItem value="BS">Bahamas</SelectItem>
                              <SelectItem value="BB">Barbados</SelectItem>
                              <SelectItem value="BZ">Belice</SelectItem>
                              <SelectItem value="BO">Bolivia</SelectItem>
                              <SelectItem value="BR">Brasil</SelectItem>
                              <SelectItem value="CA">Canadá</SelectItem>
                              <SelectItem value="CL">Chile</SelectItem>
                              <SelectItem value="CO">Colombia</SelectItem>
                              <SelectItem value="CR">Costa Rica</SelectItem>
                              <SelectItem value="CU">Cuba</SelectItem>
                              <SelectItem value="DM">Dominica</SelectItem>
                              <SelectItem value="DO">República Dominicana</SelectItem>
                              <SelectItem value="EC">Ecuador</SelectItem>
                              <SelectItem value="SV">El Salvador</SelectItem>
                              <SelectItem value="US">Estados Unidos</SelectItem>
                              <SelectItem value="GD">Granada</SelectItem>
                              <SelectItem value="GT">Guatemala</SelectItem>
                              <SelectItem value="GY">Guyana</SelectItem>
                              <SelectItem value="HT">Haití</SelectItem>
                              <SelectItem value="HN">Honduras</SelectItem>
                              <SelectItem value="JM">Jamaica</SelectItem>
                              <SelectItem value="MX">México</SelectItem>
                              <SelectItem value="NI">Nicaragua</SelectItem>
                              <SelectItem value="PA">Panamá</SelectItem>
                              <SelectItem value="PY">Paraguay</SelectItem>
                              <SelectItem value="PE">Perú</SelectItem>
                              <SelectItem value="KN">San Cristóbal y Nieves</SelectItem>
                              <SelectItem value="LC">Santa Lucía</SelectItem>
                              <SelectItem value="VC">San Vicente y las Granadinas</SelectItem>
                              <SelectItem value="SR">Surinam</SelectItem>
                              <SelectItem value="TT">Trinidad y Tobago</SelectItem>
                              <SelectItem value="UY">Uruguay</SelectItem>
                              <SelectItem value="VE">Venezuela</SelectItem>

                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="ciudad" className="text-slate-300">
                            {location.fields.city.label} <span className="text-red-400">*</span>
                          </Label>
                          <Input
                            placeholder={location.fields.city.placeholder}
                            id="ciudad"
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                general_info: {
                                  ...prev.general_info,
                                  location: {
                                    ...prev.general_info.location,
                                    address: {
                                      ...prev.general_info.location.address,
                                      city: e.target.value,
                                    },
                                  },
                                },
                              }))
                            }
                            className="bg-slate-600 border-slate-500 text-white"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="estado" className="text-slate-300">
                            {location.fields.state.label} <span className="text-red-400">*</span>
                          </Label>
                          <Input
                            placeholder={location.fields.state.placeholder}
                            id="estado"
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                general_info: {
                                  ...prev.general_info,
                                  location: {
                                    ...prev.general_info.location,
                                    address: {
                                      ...prev.general_info.location.address,
                                      state: e.target.value,
                                    },
                                  },
                                },
                              }))
                            }
                            className="bg-slate-600 border-slate-500 text-white"
                          />

                        </div>



                        <div className="space-y-2">
                          <Label htmlFor="codigoPostal" className="text-slate-300">
                            {location.fields.postalCode.label} <span className="text-red-400">*</span>
                          </Label>
                          <Input
                            placeholder={location.fields.postalCode.placeholder}
                            id="codigoPostal"
                            inputMode="text"
                            pattern="[0-9\-A-Za-z]*"
                            maxLength={10}
                            value={formData.general_info.location.address.postal_code || ""}
                            onChange={(e) => {
                              const inputValue = e.target.value;

                              // Aceptar solo letras, números y guiones, máximo 10 caracteres
                              if (/^[A-Za-z0-9\-]{0,10}$/.test(inputValue)) {
                                setFormData((prev) => ({
                                  ...prev,
                                  general_info: {
                                    ...prev.general_info,
                                    location: {
                                      ...prev.general_info.location,
                                      address: {
                                        ...prev.general_info.location.address,
                                        postal_code: inputValue,
                                      },
                                    },
                                  },
                                }));
                              }
                            }}
                            className="bg-slate-600 border-slate-500 text-white"
                          />
                        </div>
                      </div>
                      {/* Dirección */}
                      <div className="space-y-2">
                        <Label htmlFor="direccion" className="text-slate-300">
                          {location.fields.address.label} <span className="text-red-400">*</span>
                        </Label>
                        <Input
                          placeholder={location.fields.address.placeholder}
                          id="direccion"
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              general_info: {
                                ...prev.general_info,
                                location: {
                                  ...prev.general_info.location,
                                  address: {
                                    ...prev.general_info.location.address,
                                    address: e.target.value,
                                  },
                                },
                              },
                            }))
                          }
                          className="bg-slate-600 border-slate-500 text-white"
                        />
                      </div>

                      {/* Modalidad de trabajo */}
                      <div className="space-y-3">
                        <Label className="text-slate-300">
                          {modality.fields.label} <span className="text-red-400">*</span>
                        </Label>

                        <div className="flex flex-wrap gap-2 sm:gap-4">
                          <Button
                            type="button"
                            variant={
                              formData.general_info.location.work_modality === "on_site"
                                ? "default"
                                : "outline"
                            }
                            onClick={() => handleInputChange("modalidadTrabajo", "on_site")}
                            className={
                              formData.general_info.location.work_modality === "on_site"
                                ? "bg-orange-500 hover:bg-orange-600 text-white"
                                : "border-slate-500 text-black hover:bg-slate-600"
                            }
                          >
                            {modality.fields.options.onSite}
                          </Button>

                          <Button
                            type="button"
                            variant={
                              formData.general_info.location.work_modality === "remote"
                                ? "default"
                                : "outline"
                            }
                            onClick={() => handleInputChange("modalidadTrabajo", "remote")}
                            className={
                              formData.general_info.location.work_modality === "remote"
                                ? "bg-orange-500 hover:bg-orange-600 text-white"
                                : "border-slate-500 text-black hover:bg-slate-600"
                            }
                          >
                            {modality.fields.options.remote}
                          </Button>

                          <Button
                            type="button"
                            variant={
                              formData.general_info.location.work_modality === "hybrid"
                                ? "default"
                                : "outline"
                            }
                            onClick={() => handleInputChange("modalidadTrabajo", "hybrid")}
                            className={
                              formData.general_info.location.work_modality === "hybrid"
                                ? "bg-orange-500 hover:bg-orange-600 text-white"
                                : "border-slate-500 text-black hover:bg-slate-600"
                            }
                          >
                            {modality.fields.options.hybrid}
                          </Button>
                        </div>

                      </div>
                    </CardContent>
                  </Card>

                  {/* Contrato */}
                  <Card className="bg-slate-700 border-slate-600">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center space-x-2">
                        <DollarSign className="h-5 w-5 text-orange-500" />
                        <span>{contract.title}</span>
                      </CardTitle>
                      <p className="text-slate-400 text-sm">
                        {contract.description}
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Ocupación y Tipo de Contrato */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-slate-300">
                            {contract.fields.day.label} <span className="text-red-400">*</span>
                          </Label>
                          <Select
                            /*   value={formData.ocupacion} */
                            onValueChange={(value) =>
                              setFormData((prev) => ({
                                ...prev,
                                general_info: {
                                  ...prev.general_info,
                                  contract_info: {
                                    ...prev.general_info.contract_info,
                                    occupation: value,
                                  },
                                },
                              }))
                            }
                          >
                            <SelectTrigger className="bg-slate-600 border-slate-500 text-white [&[data-placeholder]>span]:text-white w-full">
                              <SelectValue placeholder="Selecciona una jornada" />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-600 border-slate-500  text-white">
                              <SelectItem value="full_time">
                                {contract.fields.day.options.fullTime}
                              </SelectItem>
                              <SelectItem value="partial_time">
                                {contract.fields.day.options.partTime}
                              </SelectItem>
                              <SelectItem value="hours">
                                {contract.fields.day.options.hourly}
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-slate-300">
                            {contract.fields.type.label}{" "}
                            <span className="text-red-400">*</span>
                          </Label>
                          <Select
                            onValueChange={(value) =>
                              setFormData((prev) => ({
                                ...prev,
                                general_info: {
                                  ...prev.general_info,
                                  contract_info: {
                                    ...prev.general_info.contract_info,
                                    contract_type_id: value,
                                  },
                                },
                              }))
                            }
                          >
                            <SelectTrigger className="bg-slate-600 border-slate-500 text-white [&[data-placeholder]>span]:text-white w-full">
                              <SelectValue placeholder={contract.fields.type.placeholder}/>
                            </SelectTrigger>
                            <SelectContent className="bg-slate-600 border-slate-500  text-white">
                              <SelectItem value="5bede754dea50e8da824565a">
                                {contract.fields.type.options.contract_for_training}
                              </SelectItem>
                              <SelectItem value="5bede7dfdea50e8da8245679">
                                {contract.fields.type.options.temporary_contract}
                              </SelectItem>
                              <SelectItem value="5bedf9abdea50e8da8245aaa">
                                {contract.fields.type.options.unlimited_contract}
                              </SelectItem>
                              <SelectItem value="64786cb0d6831b8450b522dd">
                                {contract.fields.type.options.fixed_discontinuous_contract}
                              </SelectItem>
                              <SelectItem value="65afcee9ca38245001c0b6d4">
                                {contract.fields.type.options.practice_agreement}
                              </SelectItem>
                              <SelectItem value="65fb058fbcea9e55b982e330">
                                {contract.fields.type.options.freelance}
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Moneda y Periodicidad */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-slate-300">
                            {contract.fields.salaryCurrency.label}{" "}
                            <span className="text-red-400">*</span>
                          </Label>
                          <Select
                            onValueChange={(value) =>
                              setFormData((prev) => ({
                                ...prev,
                                general_info: {
                                  ...prev.general_info,
                                  contract_info: {
                                    ...prev.general_info.contract_info,
                                    salary_min: {
                                      ...prev.general_info.contract_info
                                        .salary_min,
                                      currency: value,
                                    },
                                    salary_max: {
                                      ...prev.general_info.contract_info
                                        .salary_max,
                                      currency: value,
                                    },
                                  },
                                },
                              }))
                            }
                          >
                            <SelectTrigger className="bg-slate-600 border-slate-500 text-white [&[data-placeholder]>span]:text-white w-full" >
                              <SelectValue placeholder={contract.fields.salaryCurrency.placeholder}/>
                            </SelectTrigger>
                            <SelectContent className="bg-slate-600  text-white border-slate-500">
                              <SelectItem value="MXN">
                                {contract.fields.salaryCurrency.options.MXN}
                              </SelectItem>
                              <SelectItem value="USD">
                                {contract.fields.salaryCurrency.options.USD}
                              </SelectItem>
                              <SelectItem value="EUR">{contract.fields.salaryCurrency.options.EUR}</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-slate-300">
                           {contract.fields.periodicity.label}{" "}
                            <span className="text-red-400">*</span>
                          </Label>
                          <Select
                            /*   value={formData.periodicidadSalario} */
                            onValueChange={(value) =>
                              setFormData((prev) => ({
                                ...prev,
                                general_info: {
                                  ...prev.general_info,
                                  contract_info: {
                                    ...prev.general_info.contract_info,
                                    salary_periodicity: value,
                                  },
                                },
                              }))
                            }
                          >
                            <SelectTrigger className="bg-slate-600 border-slate-500 text-white [&[data-placeholder]>span]:text-white w-full">
                              <SelectValue placeholder={contract.fields.periodicity.placeholder}/>
                            </SelectTrigger>
                            <SelectContent className="bg-slate-600 border-slate-500 text-white">
                              <SelectItem value="annual">{contract.fields.periodicity.options.yearly}</SelectItem>
                              <SelectItem value="monthly">{contract.fields.periodicity.options.monthly}</SelectItem>
                              <SelectItem value="biweekly">{contract.fields.periodicity.options.weekly}</SelectItem>
                              <SelectItem value="weekly">{contract.fields.periodicity.options.weekly}</SelectItem>
                              <SelectItem value="per_hour">{contract.fields.periodicity.options.hourly}</SelectItem>
                              </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Salario Mínimo y Máximo */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label
                            htmlFor="salarioMinimo"
                            className="text-slate-300"
                          >
                            {contract.fields.salaryMin.label}{" "}
                            <span className="text-red-400">*</span>
                          </Label>
                          <div className="relative">
                            <Input
                              placeholder={contract.fields.salaryMin.placeholder}
                              id="salarioMinimo"
                              type="number"
                              /*    value={formData.salarioMinimo} */
                              onChange={(e) =>
                                setFormData((prev) => ({
                                  ...prev,
                                  general_info: {
                                    ...prev.general_info,
                                    contract_info: {
                                      ...prev.general_info.contract_info,
                                      salary_min: {
                                        ...prev.general_info.contract_info
                                          .salary_min,
                                        amount: parseInt(e.target.value),
                                      },
                                    },
                                  },
                                }))
                              }
                              className="bg-slate-600 border-slate-500 text-white pr-16"
                            />
                            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 text-sm">
                              MXN
                            </span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label
                            htmlFor="salarioMaximo"
                            className="text-slate-300"
                          >
                            {contract.fields.salaryMax.label}{" "}
                            <span className="text-red-400">*</span>
                          </Label>
                          <div className="relative">
                            <Input
                              id="salarioMaximo"
                              type="number"
                              placeholder={contract.fields.salaryMax.placeholder}
                              /*  value={formData.salarioMaximo} */
                              onChange={(e) => {

                                if (Number(e.target.value) < formData.general_info.contract_info.salary_min.amount) {
                                  setErrorSalaryMax(true)
                                }else{
                                  setErrorSalaryMax(false)
                                }

                                setFormData((prev) => (
                                  {
                                    ...prev,
                                    general_info: {
                                      ...prev.general_info,
                                      contract_info: {
                                        ...prev.general_info.contract_info,
                                        salary_max: {
                                          ...prev.general_info.contract_info
                                            .salary_max,
                                          amount: parseInt(e.target.value),
                                        },
                                      },
                                    },
                                  }))
                                }

                              }
                              className="bg-slate-600 border-slate-500 text-white pr-16"
                            />
                            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 text-sm">
                              MXN
                            </span>
                          </div>
                          {errorSalaryMax && <div className="text-red-500 text-sm mt-1">{contract.fields.salaryMax.messageError}</div>}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Preview and Configuration */}
                <div className="space-y-6">
                  {/* Configuración */}
                  <Card className="bg-slate-700 border-slate-600">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center space-x-2">
                        <Clock className="h-5 w-5 text-orange-500" />
                        <span>{approvalProcess.title}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="bg-slate-600 p-4 rounded-lg">
                        <div className="flex items-start space-x-2">
                          <Info className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-white mb-1">
                              {approvalProcess.subtitle}
                            </p>
                            <p className="text-xs text-slate-300 leading-relaxed">
                              {approvalProcess.description}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 space-y-3">
                        <Button
                          type="submit"
                          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-3"
                        >
                          {button}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </main>
        </div>
      </form>

      {showModal && <AzkaitModal />}
      {showModalAlert && <AzkaitModalNoVacante />}
    </div>
  );
}
