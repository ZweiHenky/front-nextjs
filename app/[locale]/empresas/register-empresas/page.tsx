"use client";

import { useState, FormEvent, useEffect } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { registerCompany, getSectors, getQuestionReferences } from "@/utils/api";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import "react-international-phone/style.css";
import { PhoneInput } from "react-international-phone";
import Link from "next/link";
import { Listbox } from "@headlessui/react";
import { CheckIcon, ChevronUpDownIcon } from "@heroicons/react/20/solid";
import { useSessionStore } from "../zustand/session";
import { useSessionStore as useSessionStoreTalento } from "@/store/auth/useSessionStore";
import toast, { Toaster } from "react-hot-toast";

interface Sector {
  id: string | number;
  name: string;
}

interface Reference {
  id: string | number;
  name?: string;
  question?: string;
  text?: string;
}

interface FormState {
  name: string;
  lastName: string;
  email: string;
  password: string;
  confirmar: string;
  phone: string;
  pregunta_referencia: string;
  companyName: string;
  companyWebsite: string;
  companySector: string;
  terminos: boolean;
}

export default function RegistroEmpresa() {
  const router = useRouter();

  const [form, setForm] = useState<FormState>({
    name: "",
    lastName: "",
    email: "",
    password: "",
    confirmar: "",
    phone: "",
    pregunta_referencia: "",
    companyName: "",
    companyWebsite: "",
    companySector: "",
    terminos: false,
  });

  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [companyWebsiteError, setCompanyWebsiteError] = useState("");
  const [companyNameError, setCompanyNameError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [showValidations, setShowValidations] = useState(false);
  const [passwordValidations, setPasswordValidations] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  });
  const [loading, setLoading] = useState(false);

  const [references, setReferences] = useState<Reference[]>([]);
  const [loadingReferences, setLoadingReferences] = useState(true);
  const [sectors, setSectors] = useState<Sector[]>([]);
  const [loadingSectors, setLoadingSectors] = useState(true);
  const {accessTokenCompany} = useSessionStore()
  const {accessTokenTalento} = useSessionStoreTalento()

  const getReferenceLabel = (ref?: Reference) => ref?.name || ref?.question || ref?.text || "";

  useEffect(() => {
    const fetchSectors = async () => {
      try {
        const data = await getSectors();
        setSectors(data.sectors);
      } catch (error) {
        console.error("Error al obtener sectores:", error);
      } finally {
        setLoadingSectors(false);
      }
    };
    fetchSectors();
  }, []);

  useEffect(() => {
    const fetchReferences = async () => {
      try {
        const data = await getQuestionReferences();
        setReferences(data.questionReference);
      } catch (error) {
        console.error("Error al obtener referencias:", error);
      } finally {
        setLoadingReferences(false);
      }
    };
    fetchReferences();
  }, []);

  const validatePasswordRules = (password: string) => {
    const validations = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    };
    setPasswordValidations(validations);
    const allValid = Object.values(validations).every(v => v);
    if (!allValid) {
      setPasswordError('La contraseña no cumple con los requisitos de seguridad.');
    } else {
      setPasswordError('');
    }
  };

  const isCorporateEmail = (email: string) => {
    const forbiddenDomains = [
      "gmail.com",
      "hotmail.com",
      "yahoo.com",
      "outlook.com",
      "live.com",
      "icloud.com",
    ];
    const domain = email.split("@")[1]?.toLowerCase();
    return domain && !forbiddenDomains.includes(domain);
  };

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleChange = (field: keyof FormState, value: string | boolean) => {
    if ((field === "name" || field === "lastName") && typeof value === "string") {
      const onlyLetters = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]*$/;
      if (!onlyLetters.test(value)) return;
    }

    setForm((prev) => ({ ...prev, [field]: value }));

    if (field === "password" && typeof value === "string") {
      validatePasswordRules(value);
      if (value === form.confirmar) {
        setConfirmPasswordError('');
      } else if (form.confirmar !== '') {
        setConfirmPasswordError('Las contraseñas no coinciden.');
      }
    }

    if (field === "confirmar" && typeof value === "string") {
      if (form.password !== value) {
        setConfirmPasswordError('Las contraseñas no coinciden.');
      } else {
        setConfirmPasswordError('');
      }
    }

    if (field === "companyName" && typeof value === "string") {
      const onlyValidName = /^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s.,&()\-]+$/;
      if (!onlyValidName.test(value)) {
        setCompanyNameError("Solo se permiten letras, números y símbolos válidos.");
      } else if (value.length > 50) {
        setCompanyNameError("El nombre de la empresa no puede exceder 50 caracteres.");
      } else if (value.trim().length < 2) {
        setCompanyNameError("El nombre de la empresa debe tener al menos 2 caracteres.");
      } else {
        setCompanyNameError("");
      }
    }

    if (field === "companyWebsite" && typeof value === "string") {
      const flexibleUrlRegex = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\S*)?$/i;
      if (value.trim() === "") {
        setCompanyWebsiteError("");
      } else if (!flexibleUrlRegex.test(value.trim())) {
        setCompanyWebsiteError("Por favor ingresa una URL válida (ej. www.ejemplo.com o ejemplo.com)");
      } else {
        setCompanyWebsiteError("");
      }
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (form.password !== form.confirmar) {
      setConfirmPasswordError("Las contraseñas no coinciden.");
      return;
    } else {
      setConfirmPasswordError("");
    }

    const { length, uppercase, lowercase, number, special } = passwordValidations;
    if (!length || !uppercase || !lowercase || !number || !special) {
      setPasswordError("La contraseña no cumple con los requisitos de seguridad.");
      return;
    } else {
      setPasswordError("");
    }
    
    if (
      !form.name.trim() ||
      !form.lastName.trim() ||
      !form.email.trim() ||
      !form.password ||
      !form.confirmar ||
      !form.phone.trim() ||
      !form.pregunta_referencia.trim() ||
      !form.companyName.trim() ||
      !form.companySector.trim() ||
      !form.terminos
    ) {
      alert("Por favor completa todos los campos obligatorios y acepta los términos.");
      return;
    }
    
    if (!validateEmail(form.email)) {
      alert("Por favor ingresa un correo electrónico válido.");
      return;
    }

    if (!isCorporateEmail(form.email)) {
      alert("Por favor ingresa un correo corporativo (ej. @azka-it.com).");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        email: form.email.trim(),
        password: form.password,
        name: form.name.trim(),
        lastName: form.lastName.trim(),
        question_reference_id: Number(form.pregunta_referencia),
        phone: form.phone.trim(),
        rolId_fk: 2,
        company: {
          name: form.companyName.trim(),
          website: form.companyWebsite.trim() || null,
          sector_id: Number(form.companySector) || null,
        },
      };

      const data = await registerCompany(payload);

      if (
        data.token &&
        typeof data.token === "string" &&
        data.token.split(".").length === 3
      ) {
        localStorage.setItem("user_token", data.token);
        const decoded: { email: string } = jwtDecode(data.token);
        if (decoded?.email) {
          localStorage.setItem("user_email", decoded.email);
        }
        localStorage.setItem("user_name", form.name.trim() + " " + form.lastName.trim());
        localStorage.setItem("user_type", "empresa");
      } else {
        throw new Error("Token inválido recibido desde el servidor");
      }

      router.push("/validate-email");

      setForm({
        name: "",
        lastName: "",
        email: "",
        password: "",
        confirmar: "",
        phone: "",
        pregunta_referencia: "",
        companyName: "",
        companyWebsite: "",
        companySector: "",
        terminos: false,
      });
    } catch (error : unknown) {

      if (error instanceof Error) {
        if(error?.message == 'Email already exists') {
          toast.error("El correo electrónico ya está registrado.");
          return
        }

        if (error.message == 'Phone already exists') {
          toast.error("El número de teléfono ya está registrado.");
          return
        }

        toast.error(error.message || "Error al registrar la empresa. Por favor intenta de nuevo.");
      }
    }finally{
      setLoading(false);
    }

    
  };

  useEffect(() => {

    if (accessTokenCompany) {
      router.push("/empresas/landing");
    }else if(accessTokenTalento){
      router.push("/talento");
    }


  }, [])

  return (
    <div
      className="min-h-screen flex items-center justify-center p-8 text-white"
      style={{
        backgroundImage: "url('/registerEmpresas/Registroempresa.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="flex flex-col lg:flex-row items-center lg:items-start max-w-7xl w-full gap-8">
        <Link href="/" className="absolute top-6 left-6 z-50">
          <img
            src="/azka-logo.png"
            alt="AZKA Logo"
            className="w-28 h-auto hover:scale-105 transition-transform"
          />
        </Link>

        <div className="w-full max-w-xl bg-opacity-60 p-6 rounded-md bg-transparent lg:ml-24">
          <form className="space-y-4 text-white" onSubmit={handleSubmit}>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex flex-col w-full">
                <label className="text-white text-sm mb-1 font-thin">
                  Nombre <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Nombre"
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  required
                  maxLength={50}
                  className="w-full bg-transparent border border-blue-500 rounded-md px-4 py-1"
                />
              </div>
              <div className="flex flex-col w-full">
                <label className="text-white text-sm mb-1 font-thin">
                  Apellido <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Apellido"
                  value={form.lastName}
                  onChange={(e) => handleChange("lastName", e.target.value)}
                  required
                  maxLength={50}
                  className="w-full bg-transparent border border-blue-500 rounded-md px-4 py-1"
                />
              </div>
            </div>

            <div className="flex flex-col w-full mb-4">
              <label className="text-white text-sm mb-1 font-thin">
                Teléfono <span className="text-red-500">*</span>
              </label>
              <PhoneInput
                defaultCountry="mx"
                value={form.phone}
                onChange={(phone) => handleChange("phone", phone)}
                inputClassName="w-full bg-transparent border border-blue-500 rounded-md px-4 py-1"
              />
            </div>

            <div className="flex flex-col mb-4">
              <label
                htmlFor="email"
                className="text-white text-sm font-semibold mb-1"
              >
                Correo corporativo <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                type="email"
                placeholder="ejemplo@tudominio.com (correo corporativo)"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                required
                className="w-full bg-transparent border border-blue-500 rounded-md px-4 py-1"
              />
            </div>

            <>
              <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <label className="block text-white text-sm mb-1 font-thin">
                    Contraseña <span className="text-red-500">*</span>
                  </label>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Contraseña"
                    value={form.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    onFocus={() => setShowValidations(true)}
                    onBlur={() => setShowValidations(false)}
                    required
                    className="w-full bg-transparent border border-blue-500 rounded-md px-4 py-1 pr-10"
                    maxLength={30}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-9 text-blue-300"
                    tabIndex={-1}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                  {passwordError && (
                    <p className="text-red-400 text-xs mt-1">{passwordError}</p>
                  )}
                </div>

                <div className="relative">
                  <label className="block text-white text-sm mb-1 font-thin">
                    Repite contraseña <span className="text-red-500">*</span>
                  </label>
                  <input
                    type={showPasswordConfirm ? "text" : "password"}
                    placeholder="Repite contraseña"
                    value={form.confirmar}
                    onChange={(e) => handleChange("confirmar", e.target.value)}
                    required
                    className="w-full bg-transparent border border-blue-500 rounded-md px-4 py-1 pr-10"
                    maxLength={30}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswordConfirm((prev) => !prev)}
                    className="absolute right-3 top-9 text-blue-300"
                    tabIndex={-1}
                  >
                    {showPasswordConfirm ? <FaEyeSlash /> : <FaEye />}
                  </button>
                  {confirmPasswordError && (
                    <p className="text-red-400 text-xs mt-1">{confirmPasswordError}</p>
                  )}
                </div>
              </div>

              {showValidations && (
                <div className="text-xs mt-2 space-y-0.5 max-w-md mx-auto md:mx-0 text-white">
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
            </>

            <div className="flex flex-col w-full mb-4">
              <label className="text-white text-sm mb-1 font-thin">
                Nombre de tu empresa <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Ej. Azka IT"
                value={form.companyName}
                onChange={(e) => handleChange("companyName", e.target.value)}
                required
                className="w-full bg-transparent border border-blue-500 rounded-md px-4 py-1"
              />
              {companyNameError && (
                <p className="text-red-400 text-xs mt-1">{companyNameError}</p>
              )}
            </div>

            <div className="flex flex-col w-full mb-4">
              <label className="text-white text-sm mb-1 font-thin">
                Sitio web de tu empresa <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="ejemplo.com o www.ejemplo.com"
                value={form.companyWebsite}
                onChange={(e) => handleChange("companyWebsite", e.target.value)}
                className="w-full bg-transparent border border-blue-500 rounded-md px-4 py-1"
              />
              {companyWebsiteError && (
                <p className="text-red-400 text-xs mt-1">
                  {companyWebsiteError}
                </p>
              )}
            </div>

            <div className="flex flex-col w-full mb-4">
              <label className="text-white text-sm mb-1 font-thin">
                Sector de la empresa <span className="text-red-500">*</span>
              </label>
              {loadingSectors ? (
                <p className="text-gray-300 text-sm">Cargando sectores...</p>
              ) : (
                <Listbox
                  value={
                    sectors.find((s: Sector) => String(s.id) === String(form.companySector)) ||
                    null
                  }
                  onChange={(sector: Sector) => handleChange("companySector", String(sector.id))}
                >
                  <div className="relative mt-1">
                    <Listbox.Button className="relative w-full cursor-default rounded-md bg-blue-900 py-2 pl-3 pr-10 text-left text-white shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 sm:text-sm">
                      <span className="block truncate">
                        {form.companySector
                          ? sectors.find((s: Sector) => String(s.id) === String(form.companySector))?.name
                          : "Selecciona un sector"}
                      </span>
                      <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                        <ChevronUpDownIcon className="h-5 w-5 text-white" aria-hidden="true" />
                      </span>
                    </Listbox.Button>
                    <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-blue-900 py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                      {sectors.map((sector) => (
                        <Listbox.Option
                          key={sector.id}
                          className={({ active }) =>
                            `relative cursor-default select-none py-2 pl-10 pr-4 ${
                              active ? "bg-blue-700 text-white" : "text-white"
                            }`
                          }
                          value={sector}
                        >
                          {({ selected }) => (
                            <>
                              <span
                                className={`block truncate ${
                                  selected ? "font-medium" : "font-normal"
                                }`}
                              >
                                {sector.name}
                              </span>
                              {selected && (
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-white">
                                  <CheckIcon className="h-5 w-5" aria-hidden="true" />
                                </span>
                              )}
                            </>
                          )}
                        </Listbox.Option>
                      ))}
                    </Listbox.Options>
                  </div>
                </Listbox>
              )}
            </div>

            <div className="flex flex-col w-full mb-4">
              <label className="text-white text-sm mb-1 font-thin">
                ¿Cómo te enteraste de AZKA IT? <span className="text-red-500">*</span>
              </label>
              {loadingReferences ? (
                <p className="text-gray-300 text-sm">Cargando opciones...</p>
              ) : (
                <Listbox
                  value={
                    references.find((r) => String(r.id) === String(form.pregunta_referencia)) ||
                    null
                  }
                  onChange={(ref: Reference) => handleChange("pregunta_referencia", String(ref.id))}
                >
                  <div className="relative mt-1">
                    <Listbox.Button className="relative w-full cursor-default rounded-md bg-blue-900 py-2 pl-3 pr-10 text-left text-white shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 sm:text-sm">
                      <span className="block truncate">
                        {form.pregunta_referencia
                          ? getReferenceLabel(
                              references.find(
                                (r) => String(r.id) === String(form.pregunta_referencia)
                              )
                            )
                          : "Selecciona una opción"}
                      </span>
                      <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                        <ChevronUpDownIcon className="h-5 w-5 text-white" aria-hidden="true" />
                      </span>
                    </Listbox.Button>
                    <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-blue-900 py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                      {references.map((ref: Reference) => (
                        <Listbox.Option
                          key={ref.id}
                          className={({ active }) =>
                            `relative cursor-default select-none py-2 pl-10 pr-4 ${
                              active ? "bg-blue-700 text-white" : "text-white"
                            }`
                          }
                          value={ref}
                        >
                          {({ selected }) => (
                            <>
                              <span
                                className={`block truncate ${
                                  selected ? "font-medium" : "font-normal"
                                }`}
                              >
                                {getReferenceLabel(ref)}
                              </span>
                              {selected && (
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-white">
                                  <CheckIcon className="h-5 w-5" aria-hidden="true" />
                                </span>
                              )}
                            </>
                          )}
                        </Listbox.Option>
                      ))}
                    </Listbox.Options>
                  </div>
                </Listbox>
              )}
            </div>

            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="terms"
                checked={form.terminos}
                onChange={(e) => handleChange("terminos", e.target.checked)}
                required
                className="mt-1"
              />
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
              disabled={loading}
              className={`w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-full mt-2 ${
                loading ? "opacity-60 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Registrando..." : "Registrarse"}
            </button>

            <p className="text-center text-white text-sm mt-2">
              ¿Ya tienes una cuenta?{" "}
              <Link href="/empresas/login-empresas" className="underline">
                Inicia sesión
              </Link>
            </p>
          </form>
        </div>

        <div className="relative w-full max-w-md h-auto mt-8 lg:mt-0 lg:w-[500px] lg:h-[500px] mx-auto">
          <img
            src="/registerEmpresas/fondo_registro.png"
            alt="Imagen registro"
            className="w-full h-full object-contain mt-52"
          />

          <div className="absolute inset-0 flex flex-col justify-start items-center text-center px-6 pt-6">
            <h1 className="text-2xl md:text-3xl font-bold text-white drop-shadow mb-2 leading-snug">
              Contrata talento tech en tiempo récord
            </h1>
            <p className="text-sm md:text-base text-white drop-shadow leading-tight">
              Conecta con desarrolladores validados en menos de 72 horas. Azkait
              acelera tu proceso de contratación con IA, expertos y una
              plataforma fácil de usar.
            </p>
          </div>
        </div>
      </div>
      <Toaster />
    </div>
  );
}