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
import AzkaitModal from "./ModalVacanteCreada";

import { Toaster, toast } from "react-hot-toast";

export default function CrearVacante() {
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
        external_id: "test",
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
          value: ["Juanito Perez"],
        },
        {
          type: "multiple_choice",
          question_id: "652ebdd42e9eaf0cf50c1db2",
          value: ["Juanita Perez"],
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
    id: 2,
  });

  // Imprimir objeto completo al cambiar
  useEffect(() => {
    console.log("Formulario actual:", formData);
  }, [formData]);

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
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/jobs/create`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const result = await res.json();

      if (!result.id_job) {
        toast.error(`No se pudo crear la vacante, ${result}`);
        return;
      }

      console.log("Respuesta API:", result);
      setShowModal(true);
    } catch (error) {
      console.error("Error al enviar:", error);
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
          {/* Main Content */}
          <main className="flex-1 p-8">
            <div className="max-w-7xl mx-auto">
              {/* Header */}
              <div className="flex items-center space-x-4 mb-8">
                <div>
                  <h1 className="text-3xl font-bold text-white">
                    Crear Nueva Vacante
                  </h1>
                  <p className="text-slate-400 mt-1">
                    Completa la información para publicar una nueva oportunidad
                    laboral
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
                        <span>Información Básica</span>
                      </CardTitle>
                      <p className="text-slate-400 text-sm">
                        Use títulos de trabajo comunes. Anuncie un trabajo a la
                        vez, por ejemplo: &quot;programador&quot;, no
                        &quot;programadores&quot;
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Título Profesional */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="tituloProfesional"
                          className="text-slate-300"
                        >
                          Título Profesional{" "}
                          <span className="text-red-400">*</span>
                        </Label>
                        <Input
                          id="tituloProfesional"
                          placeholder="Título"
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
                            Departamento <span className="text-red-400">*</span>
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
                            <SelectTrigger className="bg-slate-600 border-slate-500 text-white">
                              <SelectValue placeholder="Selecciona un departamento..." />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-600 border-slate-500">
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
                          <p className="text-xs text-slate-400">
                            Puedes gestionar{" "}
                            <span className="text-blue-400 cursor-pointer">
                              aquí
                            </span>{" "}
                            los departamentos disponibles
                          </p>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-slate-300">
                            Perfil <span className="text-red-400">*</span>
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
                            <SelectTrigger className="bg-slate-600 border-slate-500 text-white">
                              <SelectValue
                                placeholder={
                                  perfilesDisponibles.length
                                    ? "Selecciona un perfil..."
                                    : "Selecciona un departamento primero"
                                }
                              />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-600 border-slate-500">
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
                          Años de Experiencia{" "}
                          <span className="text-red-400">*</span>
                        </Label>
                        <Input
                          id="anosExperiencia"
                          placeholder="ej. 3-5 años"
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
                          Skills <span className="text-red-400">*</span>
                        </Label>
                        <div className="flex space-x-2">
                          <Input
                            placeholder="Buscar o crear aptitudes..."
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
                          Requisitos <span className="text-red-400">*</span>
                        </Label>
                        <div className="bg-slate-600 border border-slate-500 rounded-lg">
                          <Textarea
                            placeholder="Describe los requisitos del puesto..."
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
                        </div>
                      </div>

                      {/* Descripcion */}
                      <div className="space-y-2">
                        <Label className="text-slate-300">
                          Descripcion<span className="text-red-400">*</span>
                        </Label>
                        <div className="bg-slate-600 border border-slate-500 rounded-lg">
                          <Textarea
                            placeholder="Describe los requisitos del puesto..."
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
                        </div>
                      </div>

                      {/* Número de vacantes y Educación */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label
                            htmlFor="numeroVacantes"
                            className="text-slate-300"
                          >
                            Nº de vacantes{" "}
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
                            Educación mínima{" "}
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
                            <SelectTrigger className="bg-slate-600 border-slate-500 text-white">
                              <SelectValue placeholder="Selecciona educación..." />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-600 border-slate-500">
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
                        <span>Ubicación y modalidad </span>
                      </CardTitle>
                      <p className="text-slate-400 text-sm">
                        Establece el lugar de trabajo y la modalidad. Después
                        podrás configurar la visibilidad y precisión de la
                        ubicación.
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Localización */}
                      {/*      <div className="space-y-2">
                      <Label className="text-slate-300">Localización</Label>
                      <Select
                        value={""}
                        onValueChange={(value) => handleInputChange("localizacion", value)}
                      >
                        <SelectTrigger className="bg-slate-600 border-slate-500 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-600 border-slate-500">
                          <SelectItem value="AzkaIT">AzkaIT</SelectItem>
                          <SelectItem value="oficina-central">Oficina Central</SelectItem>
                          <SelectItem value="sucursal-norte">Sucursal Norte</SelectItem>
                        </SelectContent>
                      </Select>
                    </div> */}

                      {/* País, Ciudad, Código Postal */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="pais" className="text-slate-300">
                            País <span className="text-red-400">*</span>
                          </Label>
                          <Input
                            id="pais"
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                general_info: {
                                  ...prev.general_info,
                                  location: {
                                    ...prev.general_info.location,
                                    address: {
                                      ...prev.general_info.location.address,
                                      country: e.target.value,
                                    },
                                  },
                                },
                              }))
                            }
                            className="bg-slate-600 border-slate-500 text-white"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="ciudad" className="text-slate-300">
                            Ciudad <span className="text-red-400">*</span>
                          </Label>
                          <Input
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
                            State <span className="text-red-400">*</span>
                          </Label>
                          <Input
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
                          <Label
                            htmlFor="codigoPostal"
                            className="text-slate-300"
                          >
                            Código Postal{" "}
                            <span className="text-red-400">*</span>
                          </Label>
                          <Input
                            id="codigoPostal"
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                general_info: {
                                  ...prev.general_info,
                                  location: {
                                    ...prev.general_info.location,
                                    address: {
                                      ...prev.general_info.location.address,
                                      postal_code: e.target.value,
                                    },
                                  },
                                },
                              }))
                            }
                            className="bg-slate-600 border-slate-500 text-white"
                          />
                        </div>
                      </div>

                      {/* Dirección */}
                      <div className="space-y-2">
                        <Label htmlFor="direccion" className="text-slate-300">
                          Dirección <span className="text-red-400">*</span>
                        </Label>
                        <Input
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
                          Modalidad de trabajo{" "}
                          <span className="text-red-400">*</span>
                        </Label>
                        <div className="flex space-x-4">
                          <Button
                            type="button"
                            variant={
                              formData.general_info.location.work_modality ===
                              "on_site"
                                ? "default"
                                : "outline"
                            }
                            onClick={() =>
                              handleInputChange("modalidadTrabajo", "on_site")
                            }
                            className={
                              formData.general_info.location.work_modality ===
                              "on_site"
                                ? "bg-blue-500 hover:bg-blue-600 text-white"
                                : "border-slate-500 text-slate-300 hover:bg-slate-600"
                            }
                          >
                            Presencial
                          </Button>
                          <Button
                            type="button"
                            variant={
                              formData.general_info.location.work_modality ===
                              "remote"
                                ? "default"
                                : "outline"
                            }
                            onClick={() =>
                              handleInputChange("modalidadTrabajo", "remote")
                            }
                            className={
                              formData.general_info.location.work_modality ===
                              "remote"
                                ? "bg-blue-500 hover:bg-blue-600 text-white"
                                : "border-slate-500 text-slate-300 hover:bg-slate-600"
                            }
                          >
                            Remoto
                          </Button>
                          <Button
                            type="button"
                            variant={
                              formData.general_info.location.work_modality ===
                              "hybrid"
                                ? "default"
                                : "outline"
                            }
                            onClick={() =>
                              handleInputChange("modalidadTrabajo", "hybrid")
                            }
                            className={
                              formData.general_info.location.work_modality ===
                              "hybrid"
                                ? "bg-blue-500 hover:bg-blue-600 text-white"
                                : "border-slate-500 text-slate-300 hover:bg-slate-600"
                            }
                          >
                            Híbrido
                          </Button>
                        </div>
                        <p className="text-xs text-slate-400">
                          Si el trabajo es remoto, la localización se utilizará
                          a modo de gestión y para publicar en ciertos portales.
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Contrato */}
                  <Card className="bg-slate-700 border-slate-600">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center space-x-2">
                        <DollarSign className="h-5 w-5 text-orange-500" />
                        <span>Contrato</span>
                      </CardTitle>
                      <p className="text-slate-400 text-sm">
                        Especifica el tipo de contrato y el rango de salario. No
                        es necesario que el salario sea público en la oferta,
                        podrás configurar la visibilidad.
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Ocupación y Tipo de Contrato */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-slate-300">
                            Ocupación <span className="text-red-400">*</span>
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
                            <SelectTrigger className="bg-slate-600 border-slate-500 text-white">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-600 border-slate-500">
                              <SelectItem value="full_time">
                                Jornada completa
                              </SelectItem>
                              {/*     <SelectItem value="medio-tiempo">Medio tiempo</SelectItem>
                            <SelectItem value="por-horas">Por horas</SelectItem>
                            <SelectItem value="freelance">Freelance</SelectItem> */}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-slate-300">
                            Tipo de Contrato{" "}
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
                            <SelectTrigger className="bg-slate-600 border-slate-500 text-white">
                              <SelectValue placeholder="Selecciona el tipo de contrato..." />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-600 border-slate-500">
                              <SelectItem value="5bede754dea50e8da824565a">
                                Contrato para Formación en Alternancia
                              </SelectItem>
                              <SelectItem value="5bede7dfdea50e8da8245679">
                                Contrato Temporal
                              </SelectItem>
                              <SelectItem value="5bedf9abdea50e8da8245aaa">
                                Contrato Indefinido
                              </SelectItem>
                              <SelectItem value="64786cb0d6831b8450b522dd">
                                Contrato Fijo Discontinuo
                              </SelectItem>
                              <SelectItem value="65afcee9ca38245001c0b6d4">
                                Convenio de Prácticas
                              </SelectItem>
                              <SelectItem value="65fb058fbcea9e55b982e330">
                                Freelance
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Moneda y Periodicidad */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-slate-300">
                            Moneda de salario{" "}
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
                            <SelectTrigger className="bg-slate-600 border-slate-500 text-white">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-600 border-slate-500">
                              <SelectItem value="MXN">
                                peso mexicano (MXN)
                              </SelectItem>
                              <SelectItem value="USD">
                                dólar americano (USD)
                              </SelectItem>
                              <SelectItem value="EUR">euro (EUR)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-slate-300">
                            Periodicidad del salario{" "}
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
                            <SelectTrigger className="bg-slate-600 border-slate-500 text-white">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-600 border-slate-500">
                              <SelectItem value="annual">Anual</SelectItem>
                              <SelectItem value="monthly">Mensual</SelectItem>
                              {/*  <SelectItem value="quincenal">Quincenal</SelectItem>
                            <SelectItem value="semanal">Semanal</SelectItem>
                            <SelectItem value="por-hora">Por hora</SelectItem> */}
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
                            Salario Mínimo{" "}
                            <span className="text-red-400">*</span>
                          </Label>
                          <div className="relative">
                            <Input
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
                            Salario Máximo{" "}
                            <span className="text-red-400">*</span>
                          </Label>
                          <div className="relative">
                            <Input
                              id="salarioMaximo"
                              type="number"
                              /*  value={formData.salarioMaximo} */
                              onChange={(e) =>
                                setFormData((prev) => ({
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
                              className="bg-slate-600 border-slate-500 text-white pr-16"
                            />
                            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 text-sm">
                              MXN
                            </span>
                          </div>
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
                        <span>Aviso</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/*  <div className="space-y-2">
                        <Label htmlFor="fechaLimite" className="text-slate-300">
                          Fecha límite de postulación
                        </Label>
                        <Input
                          id="fechaLimite"
                          type="date"
                          onChange={e => {
                            const dateString = e.target.value; // por ejemplo: "2025-07-31"

                            // Construir manualmente el string con hora 18:00:00 y zona +00:00
                            const formatted = `${dateString}T18:00:00+00:00`;

                            setFormData(prev => ({
                              ...prev,
                              apply_form: {
                                ...prev.apply_form,
                                applies_until: formatted
                              }
                            }));
                          }}
                          className="bg-slate-600 border-slate-500 text-white"
                        />
                      </div>
 */}

                      <div className="bg-slate-600 p-4 rounded-lg">
                        <div className="flex items-start space-x-2">
                          <Info className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-white mb-1">
                              Proceso de aprobación
                            </p>
                            <p className="text-xs text-slate-300 leading-relaxed">
                              Tu vacante será revisada por nuestro equipo antes
                              de ser publicada. Este proceso toma entre 2-4
                              horas.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 space-y-3">
                        <Button
                          type="submit"
                          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-3"
                        >
                          Publicar Vacante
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
    </div>
  );
}
