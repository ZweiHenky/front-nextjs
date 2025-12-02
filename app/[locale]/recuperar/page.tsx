"use client";


import Link from "next/link";
import { useState } from "react";
import { enviarCorreoRecuperacion } from "@/utils/api";

const RecuperarContrasenaPage = () => {
  const [email, setEmail] = useState<string>("");
  const [enviado, setEnviado] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await enviarCorreoRecuperacion(email);
      setEnviado(true);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError("Ocurrió un error al enviar el enlace. Intenta nuevamente.");
        console.error(err.message);
      }
    }
  };

  return (
    <main className="flex-col min-h-[900px] flex items-center justify-center relative bg-black overflow-hidden mt-[-40px]">
      <Link href="/" className="absolute top-15 left-4 z-20">
        <img
          src="/azka-logo.png"
          alt="Logo Azka"
          className="h-9 w-auto cursor-pointer"
        />
      </Link>

      <div className="absolute inset-0 bg-[url('/fondorecu.png')] bg-cover bg-center z-0" />

      <div className="relative z-10 flex flex-col items-center text-white mb-2">
        <svg
          className="w-14 h-14 text-blue-400 mb-2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <h2 className="text-lg font-semibold">¿Olvidaste tu contraseña?</h2>
        <p className="text-sm text-gray-300 text-center">
          No te preocupes, te ayudamos a recuperarla.
        </p>
      </div>

      <div className="w-full max-w-md p-8 rounded-2xl shadow-2xl z-10 mt-10 text-white bg-gray-800/80 border-2 border-blue-600 backdrop-blur-xl">
        <h2 className="text-2xl font-bold mb-6 text-center text-white">
          Restablecer contraseña
        </h2>
        <p className="text-sm text-white mb-4">
          Ingresa tu correo electrónico y te enviaremos un enlace para
          restablecer tu contraseña.
        </p>

        {enviado ? (
          <p className="text-green-500 text-center font-medium">
            ¡Listo! Si tu correo está registrado, recibirás un enlace para
            restablecer tu contraseña.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Ingresa tu correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-blue-600 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
            />
            {error && (
              <p className="text-red-400 text-sm text-center">{error}</p>
            )}
            <button
              type="submit"
              className="w-full py-2 bg-gradient-to-r from-blue-500 to-blue-900 text-white rounded-full font-semibold"
            >
              Enviar enlace
            </button>
          </form>
        )}

        <p className="mt-4 text-center text-sm text-black">
          <Link
            href="/talento/login"
            className="text-white font-medium hover:underline"
          >
            Volver al inicio de sesión
          </Link>
        </p>
      </div>
    </main>
  );
};

export default RecuperarContrasenaPage;
