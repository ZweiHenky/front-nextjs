import api from "@/utils/interceptor";


interface SearchJobsParams {
  page: number;
  pageSize: number;
  search?: string;
}
interface GetPaginatedJobsParams {
  page: number;
  pageSize: number;
  search?: string;
}
export interface Job {
  id: string;
  title: string;
  // Agrega aquí los campos que realmente tiene tu objeto Job
}
// Verificación segura de la variable
if (!process.env.NEXT_PUBLIC_API_BASE_URL) {
  throw new Error(
    "La variable de entorno NEXT_PUBLIC_API_BASE_URL no está definida"
  );
}
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

// ------------------------ LOGIN ------------------------
export const loginUser = async (
  email: string,
  password: string
): Promise<any> => {
  try {
    const res = await api.post(`${API_BASE_URL}/api/v1/auth/login`, {
      email,
      password,
    });
    return res.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Error al iniciar sesión"
    );
  }
};
// ------------------------ REGISTRO  ------------------------
export const registerUser = async (data: FormData): Promise<any> => {
  return await api.post(`${API_BASE_URL}/api/v1/auth/register`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// ------------------------ PERFILES PROFESIONALES falta  ------------------------
export const getProfiles = async (): Promise<any> => {
  return await api.get(`${API_BASE_URL}/api/v1/professional`);
};

// ------------------------ REGISTRO JSON ------------------------
export async function registerTalent(data: any): Promise<any> {
  try {
    const response = await api.post(`${API_BASE_URL}/api/v1/auth/register`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  
    return response.data;
  } catch (error: any) {
    console.log(error);
    
    throw new Error(
      error.response?.data?.error || "Error al registrar"
    );
  }
}

// ------------------------ FILTRO DE BÚSQUEDAS falta------------------------
export async function filtroBusquedas(searchTerm: string): Promise<any> {
  try {
    const response = await api.post(
      `${API_BASE_URL}/api/v1/jobs/search`,
      {}, // body vacío si no se necesita
      {
        params: { search: searchTerm },
      }
    );
    return response.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Error al buscar ofertas filtradas"
    );
  }
}

//---------------------Mandar correo con url para restablecer contraseña----------------
export async function enviarCorreoRecuperacion(email: string) {
  try {
    const res = await api.post(
      `${API_BASE_URL}/api/v1/auth/reset-password`,
      { email },
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    return res.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Error al enviar el correo."
    );
  }
}


//-------------------Cambiar contraseña con la url enviada al correo----------------
export async function cambiarContrasena(token: string, newPassword: string) {
  try {
    const res = await api.post(
      `${API_BASE_URL}/api/v1/auth/change-password`,
      { token, newPassword },
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    return res.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Error al cambiar la contraseña"
    );
  }
}
// ------------------------ INFO DEL CANDIDATO ------------------------
export async function getCandidateInfo(candidateId: string): Promise<any> {
  try {
    const res = await api.get(
      `${API_BASE_URL}/api/v1/candidates/candidateInfo/${candidateId}`
    );

    if (res.status !== 200) {
      const errorText = res.data?.message;
      throw new Error(errorText || "Error al obtener datos del candidato");
    }

    const data = res.data;
    return data.data;
  } catch (err: any) {
    throw new Error(err.message || "Error desconocido al obtener el candidato");
  }
}

// ------------------------ BUSCAR OFERTAS PAGINADAS ------------------------
export async function fetchPaginatedJobs({
  page,
  pageSize,
  search,
}: SearchJobsParams): Promise<any[]> {
  try {
    const res = await api.post(
      `${API_BASE_URL}/api/v1/jobs/search`,
      { page, pageSize, search },
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    return res.data.data || [];
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Error desconocido al cargar ofertas"
    );
  }
}


// ------------------------ OBTENER POSTULACIONES DE UN CANDIDATO ------------------------
export async function fetchPostulaciones(
  candidate__id: string,
): Promise<any[]> {
  try {
    const res = await api.post(
      `${API_BASE_URL}/api/v1/candidature/search`,
      { candidate__id },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return res.data as any[];
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message ||
        "Error desconocido al obtener postulaciones"
    );
  }
}

// ------------------------ GET OFERTAS PAGINADAS (QUERY STRING) ------------------------
export async function getPaginatedJobs({
  page,
  pageSize,
  search,
}: GetPaginatedJobsParams): Promise<{ data: Job[]; totalPages: number }> {
  try {
    const searchParam = search ? `&search=${encodeURIComponent(search)}` : "";
    const url = `${API_BASE_URL}/api/v1/jobs?page=${page}&pageSize=${pageSize}${searchParam}`;
    const res = await api.get(url);
    return {
      data: res.data.data || [],
      totalPages: res.data.totalPages || 1,
    };
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        "Error desconocido al obtener las ofertas"
    );
  }
}
//----------------------------obtener detalle de la oferta---------------------------

export interface JobDetail {
  title?: string;
  location_id?: string;
  work_modality?: string;
  salary?: {
    min?: number;
    max?: number;
    currency?: string;
    periodicity?: string;
  };
  salary_min?: {
    amount?: number;
    currency?: string;
  };
  salary_max?: {
    amount?: number;
  };
  salary_periodicity?: string;
  description?: string;
  requirements?: string;
  contractType?: string;
  contract_type?: { name?: string };
  occupation?: string;
  experience_years?: number;
  address?: {
    address?: string;
    city?: string;
    state?: string;
    postal_code?: string;
    country?: string;
  };
}

//------------------------- Obtener detalle del trabajo------------------
export async function getJobDetail(jobId: string): Promise<JobDetail> {
  try {
    const res = await api.get(`${API_BASE_URL}/api/v1/jobs/${jobId}`);
    return res.data.data as JobDetail;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Error al obtener el detalle de la oferta"
    );
  }
}

//---------------------- Postular a trabajo--------------------
export async function postulateToJob(
  candidateId: string,
  jobId: string,

) {
  try {
    const res = await api.post(
      `${API_BASE_URL}/api/v1/candidature/create`,
      { candidate_id: candidateId, job_id: jobId },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return res.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Error al postularte."
    );
  }
}


// ------------------------ REENVIAR VERIFICACIÓN ------------------------
export async function resendVerificationEmail(
  email: string
): Promise<{ message: string }> {
  try {
    const res = await api.post(
      `${API_BASE_URL}/api/v1/auth/resend-verification-email`,
      { email },
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    return { message: res.data.message || "Correo reenviado correctamente" };
  } catch (error: any) {
    throw new Error(
      error.response?.data?.error || "Error al reenviar correo"
    );
  }
}

//----------------------------------VALIDAR CORREO----------------------------------------------//
export async function validarEmail(token: string): Promise<{ message: string }> {
  try {
    const res = await api.get(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/auth/validate-email/${token}`,
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    return { message: res.data.message || "Correo verificado correctamente" };
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Error al verificar el correo."
    );
  }
}

//--------------------- Registrar empresa----------------------------//
export const registerCompany = async (payload: object) => {
  try {
    const res = await api.post(
      `${API_BASE_URL}/api/v1/auth/registerCompany`,
      payload,
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    return res.data;
  } catch (error: any) {    
    throw new Error(
      error.response?.data?.error || "Error al registrar la empresa"
    );
  }
};

//----------------------------- Login empresa----------------------//
export const loginCompany = async (payload: {
  email: string;
  password: string;
}) => {
  try {
    const res = await api.post(
      `${API_BASE_URL}/api/v1/auth/loginCompany`,
      payload
    );
    return res.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Error al iniciar sesión");
  }
};

// --------------------- Obtener sectores  Empresas---------------------------- //
export const getSectors = async () => {
  try {
    const res = await api.get(`${API_BASE_URL}/api/v1/sector`);
    return res.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Error al obtener los sectores"
    );
  }
};

// --------------------- Obtener referencias De empresas ¿Como se entero de azka? ---------------------------- //
export const getQuestionReferences = async () => {
  try {
    const res = await api.get(`${API_BASE_URL}/api/v1/questionReference`);
    return res.data; // aquí después veremos si hay que acceder a una propiedad como en sectores
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Error al obtener referencias"
    );
  }
};
