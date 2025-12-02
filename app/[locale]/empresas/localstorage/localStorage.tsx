import { jwtDecode } from "jwt-decode";


type TokenPayload = {
  id: number;
  email: string;
  email_validate: boolean;
  iat: number;
  exp: number;
};

const TOKEN_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJyb25hbGRvLmFyYW5kYTFAYXprYS1pdC5jb20iLCJlbWFpbF92YWxpZGF0ZSI6ZmFsc2UsImlhdCI6MTc1MjE4NDA0OCwiZXhwIjoxNzUyMTkxMjQ4fQ.YLPGeyZcbNpwom0ozCocS6CmjqJDJn4mz8uI_6Rf0tw";
const USER_ID_KEY = "userId";

/**
 * Guarda el token en localStorage y extrae el userId del payload
 */
export function saveToken(token: string) {
  try {
    localStorage.setItem(TOKEN_KEY, token);

    const decoded = jwtDecode<TokenPayload>(token);
    console.log("Token decodificado:", decoded); // 🧪

    if (decoded.id) {
      console.log("Guardando userId:", decoded.id); // 🧪
      localStorage.setItem(USER_ID_KEY, decoded.id.toString());
    }
  } catch (error) {
    console.error("Token inválido:", error);
  }
}

/**
 * Obtiene el userId almacenado en localStorage
 */
export function getUserId(): number | null {
  const id = localStorage.getItem(USER_ID_KEY);
  return id ? parseInt(id, 10) : null;
}

/**
 * Obtiene el token JWT original
 */
export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Limpia el token y el userId del localStorage
 */
export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_ID_KEY);
}
