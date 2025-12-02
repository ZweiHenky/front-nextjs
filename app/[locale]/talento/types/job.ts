
export interface Job {
  title: string;
  salary_min: { amount: number };
  salary_max: { amount: number };
  id: number;
  department_name: string;
  department_profile: string;
  location: { state: string; country: string };
  published_at: Date;
  applies_until: Date;
  candidates: string;
  slots: string;
  skills: string[]
  experience_years: number
  work_modality: string;
  created_at?: string;
}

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
