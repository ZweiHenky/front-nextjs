"use client";

import Link from "next/link";
import { Suspense, useState} from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { cambiarContrasena } from "@/utils/api";
import TokenExtractor from "@/components/TokenExtractor";


const ConfigurarContrasenaPage = () => {
  const [token, setToken] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [repeatPassword, setRepeatPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showRepeat, setShowRepeat] = useState<boolean>(false);
  const [mensaje, setMensaje] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [showValidations, setShowValidations] = useState(false);
  const [passwordValidations, setPasswordValidations] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  });
  const router = useRouter();

  const validatePassword = (pwd: string) => {
    setPasswordValidations({
      length: pwd.length >= 8,
      uppercase: /[A-Z]/.test(pwd),
      lowercase: /[a-z]/.test(pwd),
      number: /\d/.test(pwd),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(pwd),
    });
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMensaje("");

    if (!token) {
      setError("Token no encontrado.");
      return;
    }

    if (
      !passwordValidations.length ||
      !passwordValidations.uppercase ||
      !passwordValidations.lowercase ||
      !passwordValidations.number ||
      !passwordValidations.special
    ) {
      setError("La contraseña no cumple con todos los requisitos.");
      return;
    }

    if (password !== repeatPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    try {
      await cambiarContrasena(token, password);
      setMensaje("¡Contraseña restablecida correctamente!");

setTimeout(() => {
  router.push("/");
}, 2500);



    //  setTimeout(() => router.push("/talento/login"), 2500);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || "Ocurrió un error.");
      }
    }
  };

  return (
    <main className="flex-col min-h-[900px] flex items-center justify-center relative bg-black overflow-hidden mt-[-40px]">
      <Suspense fallback={null}>
        <TokenExtractor onToken={setToken} />
      </Suspense>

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
        <h2 className="text-lg font-semibold">Configurar nueva contraseña</h2>
        <p className="text-sm text-gray-300 text-center">
          Establece tu nueva contraseña de acceso seguro.
        </p>
      </div>

      <div className="w-full max-w-md p-8 rounded-2xl shadow-2xl z-10 mt-10 text-white bg-gray-800/80 border-2 border-blue-600 backdrop-blur-xl">
        <h2 className="text-2xl font-bold mb-6 text-center text-white">
          Restablecer contraseña
        </h2>

        {mensaje && <p className="text-green-400 text-center mb-4">{mensaje}</p>}
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Ingresa tu nueva contraseña"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                validatePassword(e.target.value);
              }}
              onFocus={() => setShowValidations(true)}
              onBlur={() => setShowValidations(false)}
              required
              className="w-full px-4 py-2 border border-blue-600 rounded-md outline-none focus:ring-2 focus:ring-blue-500 pr-10"
            />
            <div
              className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-white"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </div>
          </div>

          {showValidations && (
            <div className="text-xs mt-2 space-y-0.5 max-w-md mx-auto md:mx-0 text-white">
              <p
                className={
                  passwordValidations.length ? "text-green-400" : "text-red-400"
                }
              >
                • Al menos 8 caracteres
              </p>
              <p
                className={
                  passwordValidations.uppercase ? "text-green-400" : "text-red-400"
                }
              >
                • Una letra mayúscula
              </p>
              <p
                className={
                  passwordValidations.lowercase ? "text-green-400" : "text-red-400"
                }
              >
                • Una letra minúscula
              </p>
              <p
                className={
                  passwordValidations.number ? "text-green-400" : "text-red-400"
                }
              >
                • Un número
              </p>
              <p
                className={
                  passwordValidations.special ? "text-green-400" : "text-red-400"
                }
              >
                • Un carácter especial (por ejemplo: ! @ # $ %)
              </p>
            </div>
          )}

          <div className="relative">
            <input
              type={showRepeat ? "text" : "password"}
              placeholder="Repite tu nueva contraseña"
              value={repeatPassword}
              onChange={(e) => setRepeatPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-blue-600 rounded-md outline-none focus:ring-2 focus:ring-blue-500 pr-10"
            />
            <div
              className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-white"
              onClick={() => setShowRepeat(!showRepeat)}
            >
              {showRepeat ? <FaEyeSlash /> : <FaEye />}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-gradient-to-r from-blue-500 to-blue-900 text-white rounded-full font-semibold"
          >
            Guardar nueva contraseña
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-white">
<Link
  href="/"
  className="text-white font-medium hover:underline"
>
  Volver al inicio
</Link>


        </p>
      </div>
    </main>
  );
};

export default ConfigurarContrasenaPage;

