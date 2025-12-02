import { Suspense } from "react";
import SpaceValidateEmail from "@/components/space-validate-email";

function ValidateEmailContent() {
  return <SpaceValidateEmail />;
}

export default function ValidateEmailPage(){
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <ValidateEmailContent />
    </Suspense>
  );
}




