"use client";

import { useRouter } from "next/navigation";
import { useState, FormEvent, useEffect } from "react";
import Link from "next/link";
import { loginUser } from "@/utils/api";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useSessionStore } from "@/store/auth/useSessionStore";
import { useSessionStore as useSessionStoreCompany } from "../../empresas/zustand/session";


const LoginCandidato = () => {
  const router = useRouter();

  const {setSession, accessTokenTalento} = useSessionStore()
  const {accessTokenCompany} = useSessionStoreCompany()

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
   
      setError("Completa todos los campos.");
      return;
    }

    setLoading(true);


    try {
      const data = await loginUser(email, password);
      console.log("Respuesta del backend:", data);
      if (!data?.user?.email_validate) {
        setError(
          `No has verificado tu email, revisa la bandeja de entrada de: ${data.user?.email}`
        );
        return;
      }

      //  Guardar la sesión en Zustand (no en sessionStorage)
  
      setSession(
        data.token,
        data.tokenRefresh,
        data.user?.name || "",
        data.user?.email,
        data.user?.id
      );
      sessionStorage.setItem("candidateId", data.user?.id || "");

      // Redirigir al home del talento
      router.push("/talento/");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || "Error al iniciar sesión.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    
    if (accessTokenTalento) {
      router.push("/talento/");
    }else if(accessTokenCompany){
      router.push("/empresas/landing");
    }


  }, [router])
  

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
          Iniciar sesión
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-blue-500 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-blue-500 rounded-md outline-none focus:ring-2 focus:ring-blue-500 pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <div className="text-right -mt-2">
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
            href="/talento/register"
            className="text-white font-medium hover:underline"
          >
            Regístrate
          </Link>
        </p>
      </div>
    </main>
  );
};

export default LoginCandidato;
