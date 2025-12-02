import { Suspense } from "react";
import NuevaContrasenaView from "./components/NuevaContrasenaView";

export default function NuevaContrasenaPage() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <NuevaContrasenaView />
    </Suspense>
  );
}
