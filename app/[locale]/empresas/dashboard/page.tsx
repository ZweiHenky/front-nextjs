"use client";
import Vacantes from "./components/Vacantes";
import { useState } from "react";
import BuscarCandidatos from "./components/BuscarCandidatos";
import CrearVacante from "./components/CrearVacante";
import AzkaitModal from "./components/ModalVacanteCreada";
import SideBar from "../componentes/SideBar";
import Header from "../componentes/Header";




export default function Page() {
    const [selectedOption] = useState("crear-vacante");

    const renderContent = () => {
        switch (selectedOption) {
            case "crear-vacante":
                return <CrearVacante />;
            case "postulaciones":
                return <Vacantes />;
            case "buscar":
                return <BuscarCandidatos />;
            case "guardados":
                return <div>Empleos Guardados</div>;
            case "mi-perfil":
                return <></>;
            case "configuracion":
                return <AzkaitModal />
            default:
                return <div>Bienvenido</div>;
        }
    };



    return (

        <div className="min-h-screen bg-slate-800 text-white">
            {/* Header */}
            <Header></Header>

            <div className="flex">
                {/* Sidebar */}
                <SideBar></SideBar>

                {/* Contenido dinámico */}
                <main className="flex-1 p-8 bg-slag-500">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
}
