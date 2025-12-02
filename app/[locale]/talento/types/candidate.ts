export interface Language {
  key: string;
  value: string;
}

export interface Curriculum {
  cv_url?: string;
  title?: string;
  summary?: string;
  skills?: string[];
  soft_skills?: string[];
  experiences: {
    title: string;
    company: string;
    start_at: string;
    end_at: string;
    description: string;
    skills?: string[];
    soft_skills?: string[];
  }[];
  educations: {
    title: string;
    school: string;
    start_at: string;
    end_at: string;
    description: string;
  }[];
  experience_years: number;
  languages: Language[];
}

export interface Candidate {
  id: string;
  name: string;
  lastName: string;
  full_name: string;
  phone?: string;
  location?: string;
  title: string;
  summary: string;
  country: string;
  state: string;
  email: string;
  years_experience: number;
  skills: string[];
  created_at: Date;
  updated_at: Date;
  curriculum: Curriculum;
  address: { country: string; state: string };
  picture_url: string
}

export interface Experience {
  title: string;
  company: string;
  start_at: Date;
  end_at: Date;
  description: string;
}


