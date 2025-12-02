'use client'
import { Job } from '@/app/[locale]/talento/types/job';
import Loader from '@/components/Loader';
import Buscador from '@/components/talento/buscar-vacantes/Buscador';
import Paginacion from '@/components/talento/buscar-vacantes/Paginacion';
import Tarjeta from '@/components/talento/buscar-vacantes/Tarjeta';
import { LayoutMain } from '@/layouts/LayoutMain'
import { useStorePostulaciones } from '@/store/talento/useStorePostulaciones';
import { fetchPaginatedJobs } from '@/utils/api';
import { useEffect, useMemo, useState } from 'react';



const BuscarVacantes = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filters, setFilters] = useState({ page: 1, search: "" });
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const {postulaciones} = useStorePostulaciones()
  const pageSize = 10;

  // 🔍 Debounce de búsqueda (espera 400 ms antes de aplicar)
  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((prev) => ({ ...prev, page: 1, search: searchTerm.trim() }));
    }, 1500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // 📡 Llamada a la API
  const fetchJobs = async () => {
    setLoading(true);
    setError(null);

    try {
      const ofertas = await fetchPaginatedJobs({
        page: filters.page,
        pageSize,
        search: filters.search,
      });

      setJobs(ofertas);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Error desconocido: " + err);
      }
    } finally {
      setLoading(false);
    }
  };

  // 🚀 Ejecuta la búsqueda cada vez que cambian los filtros
  useEffect(() => {
    fetchJobs();
  }, [filters]);

  // ⌨️ Buscar con Enter
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      setFilters({ page: 1, search: searchTerm.trim() });
    }
  };

  // 📍 Paginación
  const handlePrevious = () => {
    if (filters.page > 1) {
      setFilters((prev) => ({ ...prev, page: prev.page - 1 }));
    }
  };

  const handleNext = () => {
    // solo avanzar si hay resultados completos en esta página
    if (jobs.length === pageSize) {
      setFilters((prev) => ({ ...prev, page: prev.page + 1 }));
    }
  };

  const notApplied = jobs.filter(job => {
  const applied = postulaciones.some(post => 
    String(post.job_id).trim() === String(job.id).trim()
  );

  return !applied;
});

  // 📅 Ordenar resultados (más recientes primero)
  const sortedJobs = useMemo(() => {
    return [...notApplied].sort(
      (a, b) =>
        new Date(b.created_at || "").getTime() -
        new Date(a.created_at || "").getTime()
    );
  }, [jobs]);

  return (
    <LayoutMain>
      <div className="p-4 w-full mx-auto text-white rounded min-h-screen">

        {/* 🔍 Buscador */}
        <Buscador
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onKeyDown={handleKeyDown}
          handleSearchClick={() =>
            setFilters({ page: 1, search: searchTerm.trim() })
          }
        />

        {/* 🌀 Loader */}
        {loading && <Loader label="Cargando ofertas de trabajo..." />}

        {/* ⚠️ Error */}
        {error && <p className="text-red-500">Error: {error}</p>}

        {/* 🚫 Sin resultados */}
        {!loading && !error && jobs.length === 0 && (
          <p className="text-gray-300">No hay ofertas disponibles</p>
        )}

        {/* ✅ Lista de resultados */}
        {!loading && !error && jobs.length > 0 && (
          <ul className="space-y-4 w-full">
            {sortedJobs.map((job) => (
              <Tarjeta key={job.id} {...job} />
            ))}
          </ul>
        )}

        {/* ⏩ Paginación */}
        <Paginacion
          page={filters.page}
          pageSize={pageSize}
          jobsLength={sortedJobs.length}
          handlePrevious={handlePrevious}
          handleNext={handleNext}
        />
      </div>
    </LayoutMain>
  );
};

export default BuscarVacantes;