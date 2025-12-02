"use client";

import { useState, useEffect, useRef, ChangeEvent, FormEvent, useCallback } from "react"; // Añade 'useCallback'
import { motion } from "framer-motion";
import GlobeMesh from "./Components/GlobeMesh";
import { getProfiles, registerTalent } from "@/utils/api";
import Link from "next/link";
import { Toaster, toast } from "react-hot-toast";
import "react-international-phone/style.css";
import { PhoneInput } from "react-international-phone";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { DocumentArrowUpIcon } from "@heroicons/react/24/solid";
import { getQuestionReferences } from "@/utils/api";
import Image from "next/image";
import { useSessionStore } from "@/store/auth/useSessionStore";
import { useSessionStore as useSessionStoreCompany } from "../../empresas/zustand/session";

// Definición de las interfaces de datos
interface Profile {
  id: number;
  name: string;
}

interface FormData {
  name: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  pregunta_referencia: string;
  url_linkedin: string;
  id_professionalProfile_fk: number[];
  rolId_fk: number;
  cv: File | null;
}

interface PasswordValidations {
  length: boolean;
  uppercase: boolean;
  lowercase: boolean;
  number: boolean;
  special: boolean;
}

export default function RegisterPage() {
  const router = useRouter();

  // Gestión de estados del formulario
  const [formData, setFormData] = useState<FormData>({
    name: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
    pregunta_referencia: "",
    url_linkedin: "",
    id_professionalProfile_fk: [],
    rolId_fk: 1,
    cv: null,
  });

  const [isFormValid, setIsFormValid] = useState(false);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const searchRef = useRef<HTMLDivElement>(null); // CORRECCIÓN: Elimina el guion
  const [cvFileName, setCvFileName] = useState("");
  const [errors, setErrors] = useState<{ email?: string; phone?: string; general?: string }>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [limitMessage, setLimitMessage] = useState("");
  const MAX_FILE_SIZE = 2 * 1024 * 1024;
  const [questionReferences, setQuestionReferences] = useState<{ id: number; name: string }[]>([]);
  
  // Estados para la validación de la contraseña
  const [passwordValidations, setPasswordValidations] = useState<PasswordValidations>({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  });
  const [showValidations, setShowValidations] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [linkedinError, setLinkedinError] = useState("");

  // Estados para el campo de referencia "¿Cómo te enteraste de Azka?"
  const [referenciaSearchTerm, setReferenciaSearchTerm] = useState("");
  const [showReferenciaSuggestions, setShowReferenciaSuggestions] = useState(false);
  const referenciaRef = useRef<HTMLDivElement>(null); // CORRECCIÓN: Elimina el guion

  // Estado para validación de teléfono
  const [isPhoneValid, setIsPhoneValid] = useState(false);
  const {accessTokenTalento} = useSessionStore()
  const {accessTokenCompany} = useSessionStoreCompany()

  /**
   * Valida el formato del número de teléfono
   * @param phone Número de teléfono a validar
   * @returns boolean indicando si es válido
   */
  const validatePhone = (phone: string): boolean => {
    const cleanedPhone = phone.replace(/\D/g, '');
    return cleanedPhone.length >= 10;
  };

  /**
   * Maneja el cambio en el campo de teléfono
   * @param phone El nuevo valor del teléfono
   */
  const handlePhoneChange = (phone: string) => {
    
    const isValid = validatePhone(phone);
    setIsPhoneValid(isValid);
    if (phone && !isValid) {
      setErrors(prev => ({ ...prev, phone: "Número de teléfono inválido" }));
    } else {
      setErrors(prev => ({ ...prev, phone: undefined }));
    }
    setFormData({ ...formData, phone });
  };

  /**
   * Valida las reglas de seguridad de la contraseña en tiempo real.
   * @param password La contraseña a validar.
   */
  const validatePasswordRules = (password: string) => {
    const validations = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    };
    setPasswordValidations(validations);
    const allValid = Object.values(validations).every((v) => v);
    if (!allValid) {
      setPasswordError("La contraseña no cumple con los requisitos de seguridad.");
    } else {
      setPasswordError("");
    }
  };

  /**
   * Valida todos los campos del formulario.
   * @returns boolean indicando si el formulario es válido.
   */
  // CORRECCIÓN: Envuelve la función en useCallback
  const validateAllFields = useCallback((): boolean => {
    const { name, lastName, email, password, phone, pregunta_referencia, id_professionalProfile_fk, cv, url_linkedin } = formData;
    
    const linkedinValid = url_linkedin.trim() === "" || 
      /^(https?:\/\/)?(www\.)?linkedin\.com\/in\/[a-zA-Z0-9\-_%]+\/?$/.test(url_linkedin.trim());

    return (
      name.trim() !== "" &&
      lastName.trim() !== "" &&
      email.trim() !== "" &&
      password.trim() !== "" &&
      phone.trim() !== "" &&
      isPhoneValid &&
      pregunta_referencia.trim() !== "" &&
      id_professionalProfile_fk.length > 0 &&
      cv !== null &&
      password === passwordConfirm &&
      Object.values(passwordValidations).every(v => v) &&
      linkedinValid
    );
  }, [formData, isPhoneValid, passwordConfirm, passwordValidations]); // Añade las dependencias aquí
  
  // CORRECCIÓN: El useEffect ahora solo depende de la función 'validateAllFields'
  useEffect(() => {
    setIsFormValid(validateAllFields());
  }, [validateAllFields]);

  /**
   * Hook para manejar clics fuera del campo de referencia, cerrando las sugerencias.
   */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (referenciaRef.current && !referenciaRef.current.contains(e.target as Node)) {
        setShowReferenciaSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [referenciaRef]); // CORRECCIÓN: Agrega la dependencia del ref

  /**
   * Hook para obtener la lista de preguntas de referencia desde la API al cargar el componente.
   */
  useEffect(() => {
    const fetchQuestionReferences = async () => {
      try {
        const res = await getQuestionReferences();
        setQuestionReferences(res.questionReference);
      } catch (error) {
        console.error("Error al obtener referencias:", error);
      }
    };
    fetchQuestionReferences();
  }, []);

  /**
   * Hook para obtener los perfiles profesionales desde la API al cargar el componente.
   */
  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const response = await getProfiles();
        setProfiles(response.data);
      } catch (error) {
        console.error("Error al obtener perfiles profesionales:", error);
      }
    };
    fetchProfiles();
  }, []);

  /**
   * Hook para manejar clics fuera del campo de búsqueda de perfiles, cerrando las sugerencias.
   */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [searchRef]); // CORRECCIÓN: Agrega la dependencia del ref

    useEffect(() => {

    if (accessTokenTalento) router.push("/talento/"); 
    if(accessTokenCompany) router.push("/empresas/landing");



  }, [router])

  /**
   * Maneja los cambios en los campos del formulario.
   */
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement;
    const { name, value } = target;
    const files = target.files;

    if (name === "url_linkedin") {

      const linkedinPattern = /^(https?:\/\/)?(www\.)?linkedin\.com\/in\/[a-zA-Z0-9\-_%]+\/?$/;
      if (value.trim() !== "" && !linkedinPattern.test(value.trim())) {
        setLinkedinError("Por favor, ingresa una URL de LinkedIn válida.");
      } else {
        setLinkedinError("");
      }
    }
    
    if (name === "name" || name === "lastName") {
      const onlyLetters = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]*$/;
      if (!onlyLetters.test(value)) return;
      setFormData((prev) => ({ ...prev, [name]: value }));
    } 
    else if (name === "cv") {
      if (files && files.length > 0) {
        const file = files[0];
        if (file.type !== "application/pdf") {
          toast.error("Por favor, selecciona un archivo PDF válido.");
          target.value = "";
          return;
        }
        if (file.size > MAX_FILE_SIZE) {
          toast.error("El archivo es demasiado grande (máx. 2MB).");
          target.value = "";
          return;
        }
        setFormData((prev) => ({ ...prev, cv: file }));
        setCvFileName(file.name);
      } else {
        setFormData((prev) => ({ ...prev, cv: null }));
        setCvFileName("");
      }
    } 
    else {
      setFormData((prev) => ({ ...prev, [name]: value }));
      if (name === "password") {
        validatePasswordRules(value);
        if (value === passwordConfirm) {
          setConfirmPasswordError("");
        } else if (passwordConfirm !== "") {
          setConfirmPasswordError("Las contraseñas no coinciden.");
        }
      }
    }
  };

  /**
   * Maneja el cambio en el campo de confirmación de la contraseña.
   */
  const handlePasswordConfirmChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPasswordConfirm(value);
    if (formData.password !== value) {
      setConfirmPasswordError("Las contraseñas no coinciden.");
    } else {
      setConfirmPasswordError("");
    }
  };

  /**
   * Maneja el cambio en el campo de búsqueda de perfiles profesionales.
   */
  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const allowedChars = /^[a-zA-Z0-9\s\-]*$/;
    if (!allowedChars.test(value)) return;
    if (value.length > 30) return;

    setSearchTerm(value);
    setShowSuggestions(true);
  };

  /**
   * Maneja el envío del formulario.
   */
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateAllFields()) {
      toast.error("Por favor, completa todos los campos requeridos correctamente.");
      return;
    }

    setLoading(true);

    try {
      const data = new FormData();
      data.append("name", formData.name.trim());
      data.append("lastName", formData.lastName.trim());
      data.append("email", formData.email.trim());
      data.append("password", formData.password);
      data.append("phone", `+${formData.phone.replace(/\D/g, '')}`);
      data.append("question_reference_id", formData.pregunta_referencia);
      data.append("url_linkedin", formData.url_linkedin.trim());
      

      data.append("id_professionalProfile_fk", `[${formData.id_professionalProfile_fk.toString()}]`);

      data.append("rolId_fk", formData.rolId_fk.toString());

      if (formData.cv) {
        data.append("cv", formData.cv);
      }

      console.log(data);
      

      await registerTalent(data);
      localStorage.setItem("user_email", formData.email);
      localStorage.setItem("user_type", "candidato");

      router.push("/validate-email");
    } catch (error: unknown) {
      console.log(error);
      
      if (error instanceof Error) {
        if(error?.message == 'Email already exists') {
          toast.error("El correo electrónico ya está registrado.");
          return
        }

        if (error.message == 'Phone already exists') {
          toast.error("El número de teléfono ya está registrado.");
          return
        }
        if (error.message == 'cv is required') {
          toast.error("El CV ya está registrado.");
          return
        }

        if(error.message == "Candidate with this Viterbit ID already exists"){
          toast.error("El cv que subiste ya esta registrado");
          return
        }

        toast.error(error.message || "Error al registrar la empresa. Por favor intenta de nuevo.");
      }
    }finally{
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-[#000316] to-[#01243e] text-white overflow-auto">
      <Toaster position="top-right" />
      <Link href="/" className="absolute top-6 left-6 z-10">
        <Image
          src="/azka-logo.png"
          alt="Logo Azka"
          width={128}
          height={32}
          className="h-auto hover:scale-105 transition-transform duration-200"
        />
      </Link>
      <div className="flex flex-col md:flex-row items-center justify-center w-full px-4 py-12 gap-12 max-w-7xl mx-auto">
        <div className="flex flex-col justify-center w-full max-w-lg px-4 md:px-0">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-white text-sm mb-1 font-thin"
                >
                  Nombre <span className="text-red-500">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Nombre"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  maxLength={50}
                  className="bg-transparent border border-blue-500 text-white px-4 py-1 rounded-md placeholder-gray-400 w-full"
                />
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="block text-white text-sm mb-1 font-thin"
                >
                  Apellido <span className="text-red-400">*</span>
                </label>
                <input
                  id="lastName"
                  type="text"
                  name="lastName"
                  placeholder="Apellido"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  maxLength={50}
                  className="bg-transparent border border-blue-500 text-white px-4 py-1 rounded-md placeholder-gray-400 w-full"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="phone"
                className="block text-white text-sm mb-1 font-thin"
              >
                Teléfono <span className="text-red-500">*</span>
              </label>
              <PhoneInput
                defaultCountry="mx"
                value={formData.phone}
                onChange={handlePhoneChange}
                required
                inputClassName={`bg-transparent border ${isPhoneValid && formData.phone ? 'border-green-500' : formData.phone ? 'border-red-500' : 'border-blue-500'} text-white px-4 py-1 w-full rounded-md placeholder-gray-400`}
              />
              {errors.phone != undefined && (
                <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
              )}
              {isPhoneValid && formData.phone && (
                <p className="text-green-400 text-xs mt-1">✓ Número de teléfono válido</p>
              )}
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-white text-sm mb-1 font-thin"
              >
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-transparent border border-blue-500 text-white px-4 py-1 w-full rounded-md placeholder-gray-400"
              />
              {errors.email && (
                <p className="text-red-400 text-xs mt-1">{errors.email}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="url_linkedin"
                className="block text-white text-sm mb-1 font-thin"
              >
                URL de tu LinkedIn
              </label>
              <input
                id="url_linkedin"
                type="url"
                name="url_linkedin"
                placeholder="https://www.linkedin.com/in/..."
                value={formData.url_linkedin}
                onChange={handleChange}
                maxLength={200}
                className="bg-transparent border border-blue-500 text-white px-4 py-1 w-full rounded-md placeholder-gray-400"
              />
              {linkedinError && (
                <p className="text-red-400 text-xs mt-1">{linkedinError}</p>
              )}
            </div>
            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="relative w-full">
                <label
                  htmlFor="password"
                  className="block text-white text-sm mb-1 font-thin"
                >
                  Contraseña <span className="text-red-500">*</span>
                </label>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Contraseña"
                  value={formData.password}
                  onChange={handleChange}
                  onFocus={() => setShowValidations(true)}
                  onBlur={() => setShowValidations(false)}
                  required
                  maxLength={30}
                  className="bg-transparent border border-blue-500 text-white px-4 py-1 rounded-md placeholder-gray-400 w-full pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-4 top-8 text-blue-300"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
                {passwordError && (
                  <p className="text-red-400 text-xs mt-1">{passwordError}</p>
                )}
              </div>
              <div className="relative w-full">
                <label
                  htmlFor="passwordConfirm"
                  className="block text-white text-sm mb-1 font-thin"
                >
                  Repite contraseña <span className="text-red-500">*</span>
                </label>
                <input
                  id="passwordConfirm"
                  type={showPasswordConfirm ? "text" : "password"}
                  name="passwordConfirm"
                  placeholder="Repite contraseña"
                  value={passwordConfirm || ""}
                  onChange={handlePasswordConfirmChange}
                  required
                  maxLength={30}
                  className="bg-transparent border border-blue-500 text-white px-4 py-1 rounded-md placeholder-gray-400 w-full pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPasswordConfirm((prev) => !prev)}
                  className="absolute right-4 top-8 text-blue-300"
                >
                  {showPasswordConfirm ? <FaEyeSlash /> : <FaEye />}
                </button>
                {confirmPasswordError && (
                  <p className="text-red-400 text-xs mt-1">{confirmPasswordError}</p>
                )}
              </div>
            </div>
            {showValidations && (
              <div className="text-xs mt-2 space-y-0.5 max-w-md mx-auto md:mx-0">
                <p
                  className={
                    passwordValidations.length
                      ? "text-green-400"
                      : "text-red-400"
                  }
                >
                  • Al menos 8 caracteres
                </p>
                <p
                  className={
                    passwordValidations.uppercase
                      ? "text-green-400"
                      : "text-red-400"
                  }
                >
                  • Una letra mayúscula
                </p>
                <p
                  className={
                    passwordValidations.lowercase
                      ? "text-green-400"
                      : "text-red-400"
                  }
                >
                  • Una letra minúscula
                </p>
                <p
                  className={
                    passwordValidations.number
                      ? "text-green-400"
                      : "text-red-400"
                  }
                >
                  • Un número
                </p>
                <p
                  className={
                    passwordValidations.special
                      ? "text-green-400"
                      : "text-red-400"
                  }
                >
                  • Un carácter especial (por ejemplo: ! @ # $ %)
                </p>
              </div>
            )}
            <div className="relative" ref={searchRef}>
              <label
                htmlFor="professionalProfile"
                className="block text-white text-sm mb-1 font-thin"
              >
                Perfil profesional <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Buscar perfil profesional"
                onFocus={() => setShowSuggestions(true)}
                value={searchTerm}
                onChange={handleSearchChange}
                maxLength={30}
                className="w-full rounded-md bg-blue-900/60 backdrop-blur-md border border-white/10 py-2 px-4 text-white placeholder-gray-400 shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75"
              />
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setShowSuggestions((prev) => !prev)}
                className={`absolute right-3 top-1/2 -translate-y-1/2 transition-transform duration-200 text-white ${showSuggestions ? "rotate-180" : ""}`}
                aria-label="Mostrar opciones de perfil profesional"
                style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }}
              >
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                  <path stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.id_professionalProfile_fk.map((id) => {
                  const profile = profiles.find((p) => p.id === id);
                  if (!profile) return null;
                  return (
                    <span
                      key={id}
                      className="bg-blue-800/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm flex items-center gap-1 shadow-md"
                    >
                      {profile.name}
                      <button
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({
                            ...prev,
                            id_professionalProfile_fk: prev.id_professionalProfile_fk.filter(
                              (pid) => pid !== id
                            ),
                          }));
                          setLimitMessage("");
                        }}
                        className="ml-1 text-white hover:text-red-400 transition-colors duration-150"
                        aria-label={`Quitar perfil ${profile.name}`}
                      >
                        &#x2715;
                      </button>
                    </span>
                  );
                })}
              </div>
              {limitMessage && (
                <p className="text-red-500 text-sm mt-1">{limitMessage}</p>
              )}
              {showSuggestions && (
                <div className="absolute z-20 mt-2 max-h-60 w-full overflow-auto rounded-lg bg-[#050a1a]/95 text-white shadow-xl ring-1 ring-white/10 focus:outline-none sm:text-sm backdrop-blur-lg transition-all duration-200">
                  {profiles
                    .filter((p) =>
                      p.name.toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .slice(0, 10)
                    .map((profile) => (
                      <div
                        key={profile.id}
                        onClick={() => {
                          if (
                            formData.id_professionalProfile_fk.length < 10 &&
                            !formData.id_professionalProfile_fk.includes(profile.id)
                          ) {
                            setFormData((prev) => ({
                              ...prev,
                              id_professionalProfile_fk: [
                                ...prev.id_professionalProfile_fk,
                                profile.id,
                              ],
                            }));
                            setLimitMessage("");
                          } else {
                            setLimitMessage(
                              "Has llegado al límite máximo de 10 perfiles profesionales."
                            );
                          }
                          setSearchTerm("");
                          setShowSuggestions(false);
                        }}
                        className="cursor-pointer px-4 py-2 hover:bg-blue-800/70 transition-colors duration-150"
                      >
                        {profile.name}
                      </div>
                    ))}
                  {profiles.filter((p) =>
                    p.name.toLowerCase().includes(searchTerm.toLowerCase())
                  ).length === 0 && (
                    <div className="px-4 py-2 text-white italic">
                      No se encontraron perfiles
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="relative" ref={referenciaRef}>
              <label
                htmlFor="pregunta_referencia"
                className="block text-white text-sm mb-1 font-light"
              >
                ¿Cómo te enteraste de AzkaIT? <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="pregunta_referencia"
                name="pregunta_referencia"
                placeholder="Selecciona una opción"
                value={
                  questionReferences.find((ref) => ref.id.toString() === formData.pregunta_referencia)?.name ||
                  ""
                }
                onFocus={() => setShowReferenciaSuggestions(true)}
                onChange={(e) => {
                  setReferenciaSearchTerm(e.target.value);
                  setShowReferenciaSuggestions(true);
                  setFormData((prev) => ({
                    ...prev,
                    pregunta_referencia: "",
                  }));
                }}
                required
                className="w-full rounded-md bg-blue-900/60 backdrop-blur-md border border-white/10 py-2 px-4 text-white placeholder-gray-400 shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75"
                autoComplete="off"
              />
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setShowReferenciaSuggestions((prev) => !prev)}
                className={`absolute right-3 top-[50%] -translate-y-[5%] transition-transform duration-200 text-white ${
                  showReferenciaSuggestions ? "rotate-180" : ""
                }`}
                aria-label="Mostrar opciones de referencia"
                style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }}
              >
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                  <path stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>
              {showReferenciaSuggestions && (
                <div className="absolute z-20 mt-2 max-h-60 w-full overflow-auto rounded-lg bg-[#050a1a]/95 text-white shadow-xl ring-1 ring-white/10 focus:outline-none sm:text-sm backdrop-blur-lg transition-all duration-200">
                  {questionReferences
                    .filter((ref) =>
                      ref.name.toLowerCase().includes(referenciaSearchTerm.toLowerCase())
                    )
                    .map((ref) => (
                      <div
                        key={ref.id}
                        onClick={() => {
                          setFormData((prev) => ({
                            ...prev,
                            pregunta_referencia: ref.id.toString(),
                          }));
                          setReferenciaSearchTerm(ref.name);
                          setShowReferenciaSuggestions(false);
                        }}
                        className="cursor-pointer px-4 py-2 hover:bg-blue-800/70 transition-colors duration-150"
                      >
                        {ref.name}
                      </div>
                    ))}
                  {questionReferences.filter((ref) =>
                    ref.name.toLowerCase().includes(referenciaSearchTerm.toLowerCase())
                  ).length === 0 && (
                    <div className="px-4 py-2 text-white italic">
                      No se encontraron opciones
                    </div>
                  )}
                </div>
              )}
            </div>
            <div>
              <label className="block mb-1 font-semibold text-white">
                Adjuntar CV (PDF) <span className="text-red-500">*</span>
              </label>
              <label
                htmlFor="cv-upload"
                className="cursor-pointer inline-flex items-center gap-2 border border-blue-500 text-white bg-transparent px-4 py-1 rounded-md hover:bg-blue-500 hover:text-white transition duration-200"
              >
                <DocumentArrowUpIcon className="h-5 w-5" />
                Seleccionar archivo
              </label>
              <input
                id="cv-upload"
                type="file"
                name="cv"
                accept=".pdf"
                onChange={handleChange}
                required
                className="hidden"
              />
              {cvFileName && (
                <p className="mt-2 text-sm text-white">
                  Archivo seleccionado: {cvFileName}
                </p>
              )}
            </div>
            <div className="flex items-start gap-2">
              <input type="checkbox" id="terms" required className="mt-1" />
              <label htmlFor="terms" className="text-sm text-white">
                He leído y acepto los{" "}
                <a href="#" className="underline">
                  Términos, condiciones
                </a>{" "}
                y política de privacidad y cookies
              </label>
            </div>
            <button
              type="submit"
              disabled={loading || !isFormValid}
              className={`w-full ${loading || !isFormValid ? 'bg-gray-500 cursor-not-allowed' : 'bg-gradient-to-r from-[#fa7101] to-[#fa6d02] hover:brightness-110'} text-white font-semibold py-1 rounded-full shadow-lg transition`}
            >
              {loading ? "Registrando..." : "Completar registro"}
            </button>
            <p className="text-center text-white text-sm mt-2">
              ¿Ya tienes una cuenta?{" "}
              <Link href="/talento/login" className="underline">
                Inicia sesión
              </Link>
            </p>
          </form>
        </div>
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="flex justify-center items-center w-full max-w-lg"
        >
          <GlobeMesh />
        </motion.div>
      </div>
    </div>
  );
}