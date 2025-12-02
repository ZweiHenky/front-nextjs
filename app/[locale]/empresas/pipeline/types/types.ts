export type Candidate = {
  id: string;
  full_name: string;
  title: string;
  years: number;
  candidate_id: string;
  current_stage: { name: string; id?: string };
};

export const STAGES = [
  'Inscrito', //sourced
  // 'Entrevista Cliente',
  // 'Enviado a Cliente',
  // 'Enviado a Comercial',
  "En proceso", // 'Entrevista Reclutador', 
  'Seleccionado', //seleccionado
] as const;

export type Stage = typeof STAGES[number];

export const STAGE_MAP: Record<Stage, string> = {
  'Inscrito': '6525804d19774e7e82062b37',
  // 'Entrevista Cliente': '65395f3857bd20b5b10027a9',
  // 'Enviado a Cliente': '652e9d0d0449ed3ca9048066',
  // 'Enviado a Comercial': '65395e55548e50155b08f27d',
  'En proceso': '6525804d19774e7e82062b32',
  'Seleccionado': '654541ed896fa6dfee0eb11a',
};