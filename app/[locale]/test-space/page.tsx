"use client";

import SpaceValidateEmail from "@/components/space-validate-email";
import { Suspense } from "react";

export default function ValidateEmailPage() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <SpaceValidateEmail />
    </Suspense>
  );
}

//puede borrarse... pruebas 


