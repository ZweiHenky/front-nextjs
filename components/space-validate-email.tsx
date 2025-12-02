"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SpaceLayout from "./space-layout";
import { resendVerificationEmail } from "@/utils/api";

export default function SpaceValidateEmail() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [isVerified, setIsVerified] = useState(false);
  const [userType, setUserType] = useState("usuario"); //////nuevo estado para leer empresas...

  useEffect(() => {
    const email = localStorage.getItem("user_email");
    
    if (email) {
      setEmail(email);
    }

    const tipo = localStorage.getItem("user_type"); ////nuevo para empresas
    if (tipo === "empresa" || tipo === "candidato") {
      ////nuevo para empresas
      setUserType(tipo); ////nuevo para empresas
    } ////nuevo para empresas
  }, []);

  useEffect(() => {
    if (isVerified) {
      setMessage("");
      return;
    }

    if (secondsLeft <= 0) {
      setMessage("No se completó el registro. Por favor intenta nuevamente.");
      return;
    }

    const timeout = setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [secondsLeft, isVerified]);

  const resetTimer = () => {
    setSecondsLeft(60);
    setMessage("");
  };

  const handleResend = async () => {
    if (!email) return;
    setLoading(true);
    setMessage("");

    try {
      const { message } = await resendVerificationEmail(email);
      setMessage(message);

      const msg = message.toLowerCase();
      if (
        msg.includes("ya esta validado") ||
        msg.includes("ya está validado")
      ) {
        setIsVerified(true);
        localStorage.removeItem("user_token");
        localStorage.removeItem("email_verified");
      } else {
        resetTimer();
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        setMessage(
          error.message || "Ocurrió un error al intentar reenviar el correo."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const isError =
    message.toLowerCase().includes("error") ||
    message.toLowerCase().includes("no") ||
    message.toLowerCase().includes("ocurrió");

  return (
    <>
      <header className="w-full flex justify-start items-center px-6 py-4 absolute top-0 left-0 z-50">
        <img
          src="/azka-logo.png"
          alt="Logo AZKA IT"
          className="h-10 cursor-pointer"
          onClick={() => router.push("/")}
        />
      </header>

      {/* <SpaceLayout
        title="Valida tu correo electrónico"
        subtitle="Revisa tu bandeja de entrada y confirma tu email para continuar."
      > */}
      <SpaceLayout
        title={`Valida tu correo electrónico para tu cuenta de ${
          userType === "empresa" ? "empresa" : "candidato"
        }`}
        subtitle={`Revisa tu bandeja de entrada y confirma tu email para continuar con tu cuenta de ${
          userType === "empresa" ? "empresa" : "candidato"
        }.`}
      >
        <p className="mb-4 text-white text-center font-medium">
          <strong>{email}</strong>
        </p>

        <p className="text-white text-center mb-6">
          Tiempo restante para verificar:{" "}
          <span
            className={`font-bold ${
              secondsLeft <= 20 ? "text-red-400" : "text-green-300"
            }`}
          >
            {secondsLeft} segundos
          </span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleResend}
            disabled={loading}
            className="flex items-center justify-center flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg text-white font-semibold shadow-lg transition-transform duration-150 focus:outline-none focus:ring-4 focus:ring-cyan-400 active:scale-95"
          >
            {loading && (
              <svg
                className="animate-spin h-5 w-5 mr-2 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8z"
                />
              </svg>
            )}
            {loading ? "Reenviando..." : "Reenviar correo"}
          </button>
        </div>

        {message && (
          <p
            className={`mt-6 text-center font-medium animate-fadeIn max-w-lg mx-auto px-4 ${
              isError ? "text-red-400" : "text-green-400"
            }`}
          >
            {message}
          </p>
        )}
      </SpaceLayout>
    </>
  );
}
