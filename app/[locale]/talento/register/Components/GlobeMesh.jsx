// components/talento/GlobeMesh.jsx
import Image from "next/image";
import { motion } from "framer-motion";

const GlobeMesh = () => {
  return (

    
    <div className="relative w-full max-w-[800px] aspect-square flex justify-center items-center overflow-hidden mx-auto">

      {/* Fondo del globo */}
      <div className="relative mt-30 w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] md:w-[600px] md:h-[600px]">

  {/* Imagen de fondo (ellipse) */}
  <Image
    src="/registro/ellipse.png"
    alt="Fondo elipse"
    layout="fill"
    objectFit="contain"
    className="z-0 pointer-events-none"
  />

           <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-center px-2 sm:px-4 md:px-0">
  <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 whitespace-nowrap">
    Encuentra tu próximo empleo
  </h1>
  <p className="text-gray-300 text-sm sm:text-base md:text-lg mb-4 max-w-xs sm:max-w-md md:max-w-lg mx-auto">
    Crea tu cuenta y conecta con empresas que buscan tu talento.
  </p>
</div>

            

        <Image
          src="/registro/tierra.png"
          alt="Tierra"
          layout="fill"
          objectFit="contain"
          className="animate-fade-up duration-1000 ease-in-out z-10"
        />

        {/* Etiqueta USA */}
        
        {/* Etiqueta México */}
        <div className="absolute top-[150px] left-[120px] z-20 bg-white/10 backdrop-blur-md text-white px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm shadow-md">
          <span className="font-bold">México</span>
          <br />
          15 vacantes
        </div>

        {/* Etiqueta LATAM */}
        <div className="absolute bottom-[100px] left-[140px] z-20 bg-white/10 backdrop-blur-md text-white px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm shadow-md">
          <span className="font-bold">LATAM</span>
          <br />
          30 vacantes
        </div>

        {/* Líneas simuladas */}
        <div className="absolute top-[110px] left-[250px] w-[2px] h-[150px] bg-gradient-to-b from-blue-400 to-purple-600 opacity-50 rotate-[20deg] z-0" />
        <div className="absolute top-[180px] left-[230px] w-[2px] h-[200px] bg-gradient-to-b from-blue-400 to-purple-600 opacity-50 rotate-[30deg] z-0" />
        <div className="absolute bottom-[100px] left-[240px] w-[2px] h-[150px] bg-gradient-to-t from-blue-400 to-purple-600 opacity-50 rotate-[25deg] z-0" />
      </div>

    </div>
  );
};

export default GlobeMesh;
