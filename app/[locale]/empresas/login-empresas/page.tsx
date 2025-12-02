"use client";

import { useRouter } from "next/navigation";
import { useState, FormEvent, useEffect } from "react";
import Link from "next/link";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { loginCompany } from "@/utils/api";
import { jwtDecode } from "jwt-decode";
import { AxiosError } from "axios";
import { useSessionStore as useSessionStoreTalento } from "@/store/auth/useSessionStore";
import { useSessionStore } from "../zustand/session";

const LoginEmpresa = () => {
  const router = useRouter();

  // Zustand - sacar el setter de sesión
  const {setSession, accessTokenCompany} = useSessionStore();
  const {accessTokenTalento} = useSessionStoreTalento()

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Completa todos los campos.");
      return;
    }

    setLoading(true);
    try {
      const data = await loginCompany({ email: email.trim(), password });

    //  console.log("Respuesta del loginCompany:", data);

      if (!data?.token) {
        setError("Credenciales incorrectas.");
        return;
      }

      const decoded: { id: string; email: string, company_id:number } = jwtDecode(data.token);
      const companyId = decoded.id;
      const companyEmail = decoded.email;
      const company_id = decoded.company_id

      if (!companyId) {
        setError("No se pudo extraer el ID de la empresa.");
        return;
      }

      // Guardar sesión en Zustand persistente
      setSession(
        data.token,
        data.tokenRefresh,
        data.user?.name || "",
        companyEmail,
        companyId,
        company_id
      );

      router.push("/empresas/landing");
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        const message =
          err?.response?.data?.error ||
          err?.message ||
          "Error desconocido al iniciar sesión.";
        setError(message);
      }
    } finally {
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
    <main className="min-h-screen flex items-center justify-center relative bg-black overflow-hidden">
      <Link href="/" className="absolute top-6 left-6 z-10">
        <img
          src="/azka-logo.png"
          alt="Logo Azka"
          className="w-32 h-auto hover:scale-105 transition-transform duration-200"
        />
      </Link>

      <div className="absolute inset-0 bg-[url('/fondosesion.png')] bg-cover bg-center z-0" />

      <div className="w-full max-w-md p-8 bg-gray-800/90 backdrop-blur-xl text-white rounded-2xl shadow-2xl z-10 border border-blue-500">
        <h2 className="text-2xl font-bold mb-6 text-center text-white">
          Iniciar sesión - Empresas
        </h2>
<form onSubmit={handleLogin} className="space-y-4">
  <input
    type="email"
    placeholder="Correo electrónico"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    className="w-full px-4 py-2 border border-blue-500 rounded-full outline-none focus:ring-2 focus:ring-orange-500"
    required
  />

  <div className="relative">
    <input
      type={showPassword ? "text" : "password"}
      placeholder="Contraseña"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      className="w-full px-4 py-2 border border-blue-500 rounded-full outline-none focus:ring-2 focus:ring-orange-500 pr-10"
      required
    />
    <button
      type="button"
      onClick={() => setShowPassword((prev) => !prev)}
      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white"
      aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
    >
      {showPassword ? <FaEyeSlash /> : <FaEye />}
    </button>
  </div>

          <div className="text-right mb-1">
            <button
              type="button"
              className="text-sm text-white hover:underline"
              onClick={() => router.push("/recuperar")}
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>

  {error && <p className="text-red-600 text-sm">{error}</p>}

  <button
    type="submit"
    disabled={loading}
    className="w-full py-2 bg-gradient-to-r from-orange-500 to-orange-400 text-white rounded-full font-semibold"
  >
    {loading ? "Iniciando..." : "Iniciar Sesión"}
  </button>
</form>


        <p className="mt-4 text-center text-sm text-white">
          ¿No tienes una cuenta?{" "}
          <Link
            href="/empresas/register-empresas"
            className="text-white font-medium hover:underline"
          >
            Regístrate
          </Link>
        </p>
      </div>
    </main>
  );
};

export default LoginEmpresa;
