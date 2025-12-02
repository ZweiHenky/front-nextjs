"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

interface TokenExtractorProps {
  onToken: (token: string) => void;
}

const TokenExtractor = ({ onToken }: TokenExtractorProps) => {
  const searchParams = useSearchParams();
  const token = searchParams?.get("token") || "";

 // const token = searchParams.get("token") || "";

  useEffect(() => {
    if (token) {
      onToken(token);
    }
  }, [token, onToken]);

  return null;
};

export default TokenExtractor;
