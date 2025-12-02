// Container.tsx
import React from "react"
import { useDroppable } from "@dnd-kit/core"

type Props = {
  id: string
  title?: string
  children?: React.ReactNode
}

export function Container({ id, title, children }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div className="bg-white rounded-lg p-2 h-[90dvh] flex flex-col" ref={setNodeRef} data-id={id}>
      {/* Header */}
      <div className="mb-2 text-center">
        <h3 className="font-semibold text-black text-center text-2xl">{title}</h3>
        <hr className="bg-black h-0.5 mt-2" />
      </div>

      {/* Contenedor droppable */}
      <div
        
        className={`flex-1 transition-all rounded-md p-3 overflow-y-scroll border-2 ${
          isOver ? "border-dashed border-green-400/70 bg-green-50/40" : "border-transparent"
        }`}
        style={{
          minHeight: "8rem", // 👈 asegura que siempre haya área para soltar
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
        }}
      >
        {/* Si no hay hijos, renderiza un área vacía droppable */}
        {React.Children.count(children) === 0 ? (
          <div
            className={`flex items-center justify-center text-slate-400 text-sm rounded-md border border-dashed ${
              isOver ? "border-green-400 bg-green-50/60" : "border-slate-200"
            }`}
            style={{
              minHeight: "6rem",
              flex: 1,
              width: "100%",
            }}
          >
            Arrastra aquí
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  )
}
