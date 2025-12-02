import { useParams } from "next/navigation";

export const useTranslate = <T,>(dictionaries: Record<string, T>) => {

    const params = useParams();
    const locale = params.locale as string;

    function getDictionary(locale: string): T {
      return dictionaries[locale];
    }
   
    return {
        locale,
        getDictionary
    }
}