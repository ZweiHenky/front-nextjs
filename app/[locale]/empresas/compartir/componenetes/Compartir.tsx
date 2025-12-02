"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Share2, Copy, MapPin, Users, DollarSign } from "lucide-react";
import { useEffect, useState } from "react";
import { getJobById } from "@/utils/api.empresas/api.empresas.vacantes";
import { useSearchParams } from "next/navigation";
import { Job } from "@/app/[locale]/talento/types/job";


export default function AzkaitJobShare() {
  const searchParams = useSearchParams();
  const jobId = searchParams?.get("jobId") || "";
 // const jobId = searchParams.get("jobId");
  const jobUrl = `${process.env.NEXT_PUBLIC_URL_SITE}/vacante/${jobId}`;
  const [copied, setCopied] = useState(false);
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);

  const handleCopy = () => {
    navigator.clipboard.writeText(jobUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const fetchJob = async () => {
      const data = await getJobById(jobId as string);
      setJob(data.data);
      console.log(data.data);

      setLoading(false);
    };

    if (jobId) fetchJob();
  }, []);

  if (loading) return <p>Cargando vacante...</p>;
  if (!job) return <p>No se encontró la vacante.</p>;

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="flex">
        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Vacantes Destacadas */}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Job Card Principal */}
            <div className="space-y-6">
              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-4 text-white">
                    {job.title}
                  </h2>

                  <div className="flex items-center space-x-4 mb-6 text-slate-400">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">Remoto local</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-green-400" />
                      <span className="text-sm text-green-400">
                        {job.salary_min && job.salary_max
                          ? job.salary_min.amount === job.salary_max.amount
                            ? `$${job.salary_min.amount}`
                            : `$${job.salary_min.amount} - $${job.salary_max.amount}`
                          : "No especificado"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 mb-8">
                    <Badge className="bg-orange-500/20 text-orange-400 border border-orange-500/30">
                      Angular JS
                    </Badge>
                    <Badge className="bg-orange-500/20 text-orange-400 border border-orange-500/30">
                      Java
                    </Badge>
                    <Badge className="bg-orange-500/20 text-orange-400 border border-orange-500/30">
                      Spring Boot
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-slate-500">
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>45 postulantes</span>
                      </div>
                    </div>
                    <span className="text-orange-500 text-sm font-medium">
                      azkait
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Candidates Circle */}
            </div>

            {/* Share Section */}
            <div className="space-y-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                      <Share2 className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">
                      Comparte tu oferta de trabajo
                    </h3>
                  </div>

                  <div className="flex items-center space-x-2 mb-6">
                    <Input
                      value={jobUrl}
                      readOnly
                      className="flex-1 bg-slate-700 border-slate-600 text-white focus:border-orange-500"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleCopy}
                      className={`transition-all duration-200 ${
                        copied
                          ? "bg-green-500 text-white border-green-500"
                          : "border-slate-600 text-slate-300 hover:border-orange-500 hover:bg-slate-700"
                      }`}
                    >
                      {copied ? "¡Copiado!" : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>

                  <div className="mb-8">
                    <p className="text-sm text-slate-400 mb-4 font-medium">
                      Compartir en redes sociales:
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        className="bg-blue-600 hover:bg-blue-700 text-white justify-start space-x-3 h-12"
                        onClick={() =>
                          window.open("https://www.linkedin.com", "_blank")
                        }
                      >
                        <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 34 34"
                            fill="#0A66C2"
                            className="w-4 h-4"
                          >
                            <path d="M34,20.452V34H27.019V21.433c0-3.156-1.127-5.314-3.946-5.314c-2.153,0-3.429,1.45-3.99,2.852 c-0.205,0.5-0.256,1.196-0.256,1.896V34H12.845c0,0,0.093-22.849,0-25.215h6.981v3.574c0.926-1.428,2.579-3.463,6.287-3.463 C30.286,8.896,34,11.758,34,20.452z M4.005,1.113C1.777,1.113,0,2.908,0,5.085c0,2.153,1.752,3.998,3.953,3.998h0.046 c2.28,0,4.005-1.845,4.005-3.998C8.004,2.908,6.285,1.113,4.005,1.113z M0.469,34h7.07V8.785h-7.07V34z" />
                          </svg>
                        </div>
                        <span>LinkedIn</span>
                      </Button>
                      <Button
                        className="bg-green-500 hover:bg-green-600 text-white justify-start space-x-3 h-12"
                        onClick={() => window.open("https://wa.me", "_blank")}
                      >
                        <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="#25D366"
                            viewBox="0 0 24 24"
                            className="w-4 h-4"
                          >
                            <path d="M20.52 3.48A11.94 11.94 0 0 0 12 0C5.372 0 0 5.372 0 12c0 2.124.556 4.145 1.617 5.942L0 24l6.296-1.641A11.934 11.934 0 0 0 12 24c6.628 0 12-5.372 12-12 0-3.2-1.248-6.211-3.48-8.52zM12 22a9.953 9.953 0 0 1-5.137-1.418l-.367-.221-3.737.973.996-3.638-.238-.375A9.97 9.97 0 0 1 2 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10zm5.292-7.708c-.292-.146-1.725-.851-1.99-.947-.266-.097-.46-.146-.654.146s-.747.947-.916 1.144c-.168.195-.337.219-.63.073-.292-.146-1.233-.455-2.35-1.45-.868-.774-1.452-1.73-1.622-2.022-.168-.292-.018-.45.128-.596.132-.132.292-.337.438-.505.146-.168.195-.292.292-.487.097-.195.048-.365-.024-.512-.073-.146-.654-1.577-.896-2.15-.237-.57-.478-.494-.654-.503-.168-.009-.365-.011-.562-.011s-.512.073-.78.365c-.266.292-1.04 1.016-1.04 2.48s1.065 2.873 1.213 3.072c.146.195 2.095 3.2 5.08 4.487.709.306 1.262.49 1.693.626.712.226 1.36.194 1.872.118.571-.085 1.725-.704 1.971-1.385.243-.682.243-1.267.17-1.385-.073-.119-.27-.195-.562-.341z" />
                          </svg>
                        </div>
                        <span>WhatsApp</span>
                      </Button>
                      <Button
                        className="bg-slate-900 hover:bg-black text-white justify-start space-x-3 h-12"
                        onClick={() => window.open("https://x.com", "_blank")}
                      >
                        <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                          <span className="text-black text-sm font-bold">
                            𝕏
                          </span>
                        </div>
                        <span>X</span>
                      </Button>
                      <Button
                        className="bg-blue-500 hover:bg-blue-600 text-white justify-start space-x-3 h-12"
                        onClick={() =>
                          window.open("https://www.facebook.com", "_blank")
                        }
                      >
                        <div className="w-6 h-6 bg-blue rounded flex items-center justify-center">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="#1877F2"
                            className="w-4 h-4"
                          >
                            <path
                              fill="currentColor"
                              d="M22.675 0h-21.35C.6 0 0 .6 0 1.325v21.351C0 23.4.6 24 1.325 24h11.495V14.708h-3.13v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.794.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.312h3.587l-.467 3.622h-3.12V24h6.116C23.4 24 24 23.4 24 22.675V1.325C24 .6 23.4 0 22.675 0z"
                            />
                          </svg>
                        </div>
                        <span>Facebook</span>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
