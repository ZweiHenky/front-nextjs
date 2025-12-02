
import { Suspense } from "react";
import DashBoard from "./componentes/Dashboard";

export default function RecomendacionesPage() {
  return (
    <Suspense fallback={<div className="text-white p-4">Cargando recomendaciones...</div>}>
      <DashBoard />
    </Suspense>
  );
}
