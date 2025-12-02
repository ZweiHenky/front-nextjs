import api from "@/app/[locale]/empresas/zustand/interceptor";



const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL + "/api/v1";


/*  export const getJobsByCompany = async (companyId: number) => {
  const res = await axios.get(`${BASE_URL}/jobs/company/${companyId}?status=all`);
  return res.data; 
}; */

export const getPublishedJobsByCompany = async (companyId: number) => {
  const res = await api.get(`${BASE_URL}/jobs/company/${companyId}?status=published`);
  return res.data; 
};

export const getDarfatJObsBYCompany = async (companyId: number) => {
  const res = await api.get(`${BASE_URL}/jobs/company/${companyId}?status=draft`);
  return res.data; 
}

/* export const getArchivedJobsByCompany = async (companyId: number) => {
  const res = await axios.get(`${BASE_URL}/jobs/company/${companyId}?status=archived`);
  return res.data; 
} */

export const getInternalJobsByCompany = async (companyId: number) => {
  const res = await api.get(`${BASE_URL}/jobs/company/${companyId}?status=internal`);
  return res.data; 
}

export const getJobById = async (jobId: string) => {
  try {
    const res = await api.get(`${BASE_URL}/jobs/${jobId}`);
    return res.data;
  } catch (error) {
    console.error("Error al obtener la vacante:", error);
    return null;
  }
}

export const fetchCandidateRecommendations = async (
  skills: string[],
  experience: string,
  page: number,
  pageSize: number = 4
) => {
  if (skills.length === 0) return { data: [], totalPages: 1 };

  const filters = skills.slice(0, 5).map((skill) => ({
    field: "curriculum__skills",
    operator: "contains",
    value: skill,
  }));

  filters.push({
    field: "curriculum__experience_years",
    operator: "equals",
    value: experience,
  });

  const body = {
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
  };

  const res = await api.post(`${BASE_URL}/candidates/recommendations`, body);
  return {
    data: res.data.data || [],
    totalPages: res.data.meta?.total_pages || 1,
  };
};


export const agregarCandidatoAlPipeline = async (
  candidateId: string,
  jobId: string
) => {
  try {
    const response = await api.post(`${BASE_URL}/candidature/create`, {
      candidate_id: candidateId,
      job_id: jobId,
    });

    return {
      success: true,
      data: response.data,
    };
  } catch (error: any) {
    console.error("Error al agregar al pipeline:", error.response?.data || error);
    return {
      success: false,
      error: error.response?.data || error.message,
    };
  }
};


export const getCandidateById = async (candidateId: string) => {
  try {
    const res = await api.get(`${BASE_URL}/candidates/candidate/${candidateId}`);
    return res.data;
  } catch (error) {
    console.error("Error al obtener el candidato:", error);
    throw error;
  }
};

export const getCompanyJobCount = async (companyId: number) => {
  try {
    const response = await api.get(`${BASE_URL}/jobs/company/counter/${companyId}`);
    return response.data; 
  } catch (error) {
    console.error("Error al obtener el contador de vacantes:", error);
    return null;
  }
};

