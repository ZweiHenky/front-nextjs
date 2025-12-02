
import { Suspense } from "react";
import AzkaitJobShare from "./componenetes/Compartir";

export default function Page() {
  return (
    <Suspense fallback={<div className="text-white p-4">Cargando vista de compartir...</div>}>
      <AzkaitJobShare />
    </Suspense>
  );
}
