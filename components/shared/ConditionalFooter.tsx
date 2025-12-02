"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

const ConditionalFooter = () => {
  const pathname = usePathname();

  if (!pathname) return null;

  const showFooter =
    pathname === "/" ||
    pathname.startsWith("/infoEmpresas") ||
    pathname.startsWith("/staffingEmpresas") ||
    pathname.startsWith("/talento/info");

  return showFooter ? <Footer /> : null;
};

export default ConditionalFooter;
