
import api from "@/app/[locale]/empresas/zustand/interceptor";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL + "/api/v1";
type FiltersPayload = {
  filters: {
    groups: {
      filters: {
        field: string
        operator: "contains" | "equals"
        value: string | number
      }[]
      operator: "and" | "or"
    }[]
  }
  page: number
  page_size: number
}

function buildFiltersPayload(skills: string[], experienceYears: number, page = 1, pageSize = 10): FiltersPayload {
  const filters = [
    ...skills.map(skill => ({
      field: "curriculum__skills",
      operator: "contains" as const,
      value: skill,
    })),
    {
      field: "curriculum__experience_years",
      operator: "equals" as const,
      value: experienceYears,
    },
  ]

  return {
    filters: {
      groups: [
        {
          filters,
          operator: "and",
        },
      ],
    },
    page,
    page_size: pageSize,
  }
}

export async function fetchRecommendedCandidates(
  skills: string[],
  experienceYears: number,
  page = 1,
  pageSize = 10
) {
  const payload = buildFiltersPayload(skills, experienceYears, page, pageSize)

  try {
    const response = await api.post(`${BASE_URL}/candidates/recommendations`, payload)
    return response.data // se espera { data: [], total: number }
  } catch (error) {
    console.error("Error fetching recommendations", error)
    throw new Error("Error fetching recommendations")
  }
}


export const createJob = async (formData: any) => {
  try {

    const response = await api.post(`${BASE_URL}/jobs/create`, formData, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (error: any) {
    console.error("Error al crear la vacante:", error);
    throw error;
  }
};


export const counterViews = async (jobId: number) => {
  try{
    const response = await api.get(`${BASE_URL}/company/views/${jobId}`);
    return response.data;
  }catch (error : any) {
    console.error("Error al contar vistas de la vacante:", error);
    throw error;
  }
}


export const incrementCompanyViews = async (companyId:number) => {
  const response = await api.get(`${BASE_URL}/company/views/${companyId}`);
  return response.data;
};


export const getCompanyViews = async (companyId: number) => {
  try {
    const response = await api.get(`${BASE_URL}/company/counter/${companyId}`);
    return response.data;
  } catch (error: any) {
    console.error("Error al obtener vistas de la empresa:", error);
    throw error;
  }
}


export const getCompanyCounter = async (companyId: number) => {
  const res = await api.get(`${BASE_URL}/company/counter/${companyId}`);
  return res.data; // esto será un número, como 10
};






