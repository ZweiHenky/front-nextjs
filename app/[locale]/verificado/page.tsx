"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { FaCheckCircle } from "react-icons/fa";

export default function VerifiedPage() {
  const router = useRouter();

  useEffect(() => {
      localStorage.setItem("email_verified", "true");

      const timeout = setTimeout(() => {
  const tipo = localStorage.getItem("user_type");
  const destino =
    tipo === "empresa" ? "/empresas/login-empresas" : "/talento/login";
  router.push(destino);
}, 8000);

    // const timeout = setTimeout(() => {
    //   router.push("/empresas/login-empresas");
    // }, 8000);

    return () => clearTimeout(timeout);
  }, [router]);

  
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
      <FaCheckCircle className="text-6xl text-green-400 mb-4 animate-pulse" />
      <p className="text-white text-xl font-semibold mb-8">¡Correo verificado con éxito!</p>

      <div className="bg-[#2c5c34]/70 border border-green-400/60 rounded-lg p-8 max-w-md w-full mb-8 backdrop-blur-sm">
        <p className="bg-[#2c5c34]/70 border border-green-400/60 rounded-md p-4 text-white text-center max-w-xs mx-auto">
          Ya puedes iniciar sesión con tu cuenta para continuar.
        </p>
        <p className="mt-4 text-center text-sm opacity-90">
          Serás redirigido automáticamente...
        </p>
      </div>

      <button
      onClick={() => {
  const tipo = localStorage.getItem("user_type");
  const destino =
    tipo === "empresa" ? "/empresas/login-empresas" : "/talento/login";
  router.push(destino);
}}

       // onClick={() => router.push("/empresas/login-empresas")}
        className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-900 hover:from-blue-700 hover:to-green-950 text-white font-semibold transition"
      >
        Iniciar sesión ahora
      </button>
    </div>
  </>
);


}
