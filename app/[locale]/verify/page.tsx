"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FaExclamationTriangle } from "react-icons/fa";
import { validarEmail } from "@/utils/api";

export default function VerifyPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen bg-[#001027] text-white">
          <p className="text-lg font-semibold">Cargando verificación...</p>
        </div>
      }
    >
      <VerifyInner />
    </Suspense>
  );
}

function VerifyInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams?.get("token") || "";
  //const token = searchParams.get("token");

  const [status, setStatus] = useState<"verifying" | "success" | "error">(
    "verifying"
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [userType, setUserType] = useState("usuario"); // Por defecto genérico

  useEffect(() => {
    if (typeof window !== "undefined") {
      const tipo = localStorage.getItem("user_type");
      setUserType(tipo === "empresa" ? "empresa" : "candidato");
    }

    if (!token) {
      setStatus("error");
      setErrorMessage(
        "El enlace de verificación puede haber expirado o ser inválido."
      );
      return;
    }

    localStorage.setItem("user_token", token); // se guarda el token para luego extraer el correo

    async function verifyToken() {
      try {
        await validarEmail(token!);

        setStatus("success");

        setTimeout(() => {
          router.push("/verificado");
        }, 2000);




        
} catch (error: unknown) {
  let msg = "";

  if (error && typeof error === "object" && "message" in error) {
    msg = String((error as { message?: string }).message);
  }

  //  Si el mensaje dice "Correo ya verificado", lo tratamos como éxito
  // if (msg.toLowerCase().includes("ya verificado")) {
  //   setStatus("success");
  //   setTimeout(() => {
  //     router.push("/verificado");
  //   }, 2000);
  //   return;
  // }
  if (
  msg.toLowerCase().includes("ya verificado") ||
  msg.toLowerCase().includes("ya está validado") ||
  msg.toLowerCase().includes("ya esta validado") ||
  msg.toLowerCase().includes("ya fue verificado")
) {
  setStatus("success");
  setTimeout(() => {
    router.push("/verificado");
  }, 2000);
  return;
}

  setStatus("error");
  setErrorMessage(msg || "Error al verificar el correo.");
}

    }

    verifyToken();
  }, [token, router]);

  if (status === "verifying") {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#001027] text-white">
        <p className="text-lg font-semibold">
          Verificando tu cuenta de {userType}...
        </p>
      </div>
    );
  }

  if (status === "error") {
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

        <div
          className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center px-4"
          style={{ backgroundImage: "url('/fondorecu.png')" }}
        >
          <FaExclamationTriangle className="text-6xl text-red-400 mb-4" />
          <p className="text-white text-xl font-semibold mb-8">
            Error en la verificación
          </p>

          <div className="bg-[#5c2c34]/70 border border-red-400/60 rounded-lg p-8 max-w-md w-full mb-8 backdrop-blur-sm">
            <p className="bg-[#5c2c34]/70 border border-red-400/60 rounded-md p-4 text-white text-center max-w-xs mx-auto">
              Token no verificado correctamente
            </p>
            <p className="mt-4 text-center">{errorMessage}</p>
          </div>

          <button
            //  onClick={() => router.push("/validate-email")}
            onClick={() => {
              const tipo = localStorage.getItem("user_type");
              const destino =
                tipo === "empresa" ? "/validate-email" : "/validate-email"; // mismo endpoint, pero puedes separar si algún día necesitas
              router.push(destino);
            }}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-900 hover:from-blue-700 hover:to-blue-950 text-white font-semibold transition"
          >
            Regresar a verificar correo
          </button>
        </div>
      </>
    );
  }

  return null; // si todo salió bien, solo redirige
}
