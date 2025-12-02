'use client'

import { useEffect, useState } from "react"
import {
  DndContext,
  type DragEndEvent,
  type DragStartEvent,
  type UniqueIdentifier,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  rectIntersection,
  CollisionDetection,
  closestCorners
} from "@dnd-kit/core"
import { SortableContext, sortableKeyboardCoordinates } from "@dnd-kit/sortable"
import { Container } from "./Container"
import { Item } from "./Item"
import { type Candidate } from "../types/types"
import api from "../../zustand/interceptor"
import { Badge } from "lucide-react"

type DNDItem = {
  candidature_id: UniqueIdentifier
  title: string
  candidate_id: UniqueIdentifier
  name:string
}

type DNDContainer = {
  id: UniqueIdentifier
  title: string
  items: DNDItem[]
}

export default function Pipeline() {
  const [titleJob, setTitleJob] = useState<string | null>()
  const [jobId, setJobId] = useState<string | null>(null)
  const [containers, setContainers] = useState<DNDContainer[]>([
    { id: "container-6525804d19774e7e82062b37", title: "Inscrito", items: [] },
    { id: "container-6525804d19774e7e82062b32", title: "En proceso", items: [] },
    { id: "container-654541ed896fa6dfee0eb11a", title: "Seleccionado", items: [] },
    { id: "container-654541ed896fa6dfee0eba1a", title: "Decliando", items: [] },
    { id: "container-654541ed896fa6bfee0eb11a", title: "Declina", items: [] }
  ])
  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search)
      setJobId(params.get("jobId"))
      setTitleJob(params.get("job_title"))
    }
  }, [])

  useEffect(() => {
    if (!jobId) return

    async function fetchCandidates() {
      try {
        const response = await api.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/candidature/jobId/`,
          { jobId, page: 1, pageSize: 100 },
          { headers: { "Content-Type": "application/json" } }
        )
        const data = response.data.data as Candidate[]

        console.log(data);
        
        const updatedContainers = containers.map(container => {
          const updatedItems = data
            .filter(cand => {
              const stageId = cand.current_stage.id
              return (
                (stageId === "6525804d19774e7e82062b37" && container.id === "container-6525804d19774e7e82062b37") ||
                (stageId === "6525804d19774e7e82062b32" && container.id === "container-6525804d19774e7e82062b32") ||
                (stageId === "654541ed896fa6dfee0eb11a" && container.id === "container-654541ed896fa6dfee0eb11a")
              )
            })
            .map(cand => ({ candidature_id: `item-${cand.candidate_id}`, title: cand.title, candidate_id: cand.id, name:cand.full_name }))

          return { ...container, items: updatedItems }
        })

        setContainers(updatedContainers)
      } catch (error) {
        console.error("Error fetching candidates:", error)
      }
    }

    fetchCandidates()
  }, [jobId])

  const findValueOfItems = (id: UniqueIdentifier | undefined, type: "container" | "item") => {
    if (type === "container") return containers.find(c => c.id === id)
    return containers.find(c => c.items.some(i => i.candidature_id === id))
  }

  const findItemTitle = (id: UniqueIdentifier | undefined) =>
    findValueOfItems(id, "item")?.items.find(i => i.candidature_id === id)?.title || ""

  // const findContainerTitle = (id: UniqueIdentifier | undefined) =>
  //   findValueOfItems(id, "container")?.title || ""

  // const findContainerItems = (id: UniqueIdentifier | undefined) =>
  //   findValueOfItems(id, "container")?.items || []

  const customCollisionDetection: CollisionDetection = ({
    active,
    collisionRect,
    droppableContainers,
    droppableRects,
    pointerCoordinates,
  }) => {
    if (!droppableContainers || droppableContainers.length === 0) return []

    const validContainers = droppableContainers.filter(c => c.rect)
    if (validContainers.length === 0) return []

    // Usa closestCorners primero, rectIntersection como fallback
    const intersections = closestCorners({
      active,
      collisionRect,
      droppableContainers: validContainers,
      droppableRects,
      pointerCoordinates,
    })

    if (intersections && intersections.length > 0) return intersections

    return rectIntersection({
      active,
      collisionRect,
      droppableContainers: validContainers,
      droppableRects,
      pointerCoordinates,
    }) || []
  }


  const handleDragStart = (event: DragStartEvent) => setActiveId(event.active.id)

  const changeStatus = async(candidate_id:UniqueIdentifier, container_id:UniqueIdentifier)=>{
          await api.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/candidature/status`,{
            id:String(candidate_id),
            stage_id:String(container_id).split('-')[1]
      })

  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over) return

    const isItemActive = active.id.toString().includes("item")
    const newContainers = [...containers]

    if (isItemActive) {
      const activeContainer = newContainers.find(c => c.items.some(i => i.candidature_id === active.id))
      if (!activeContainer) return

      let overContainer = newContainers.find(c => c.items.some(i => i.candidature_id === over.id))
      let overItemIndex = -1

      if (!overContainer && over.id.toString().includes("container")) {
        overContainer = newContainers.find(c => c.id === over.id)
      } else if (overContainer) {
        overItemIndex = overContainer.items.findIndex(i => i.candidature_id === over.id)
      }

      if (!overContainer) {
        setActiveId(null)
        return
      }

      const activeContainerIndex = newContainers.findIndex(c => c.id === activeContainer.id)
      const overContainerIndex = newContainers.findIndex(c => c.id === overContainer.id)
      const itemIndex = activeContainer.items.findIndex(i => i.candidature_id === active.id)

      const [movedItem] = newContainers[activeContainerIndex].items.splice(itemIndex, 1)

    if (overItemIndex >= 0) {
      // Inserta exactamente en la posición del item sobre el que se suelta
      newContainers[overContainerIndex].items.splice(overItemIndex, 0, movedItem)
    } else {
      // Si se suelta en un contenedor vacío o fuera de un item específico, va al final
      newContainers[overContainerIndex].items.push(movedItem)
    }


      if (activeContainer.title !== overContainer.title) {
        console.log("🟦 Item movido:", movedItem)
        console.log("🟩 De:", activeContainer.id)
        console.log("🟥 A:", overContainer.id)


        changeStatus(movedItem.candidate_id, overContainer.id)
        
      }

      setContainers(newContainers)
    }

    setActiveId(null)
  }

  return (
    <div className="min-h-screen">
      <h1 className="text-xl lg:text-3xl font-bold text-white mb-6 lg:mb-8">
            Encuentra a tu candidato ideal con el motor AI de Azkait
          </h1>

          {/* Header del trabajo */}
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <h2 className="text-lg lg:text-xl font-bold text-white">{titleJob}</h2>
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Activa</Badge>
              </div>


            </div>
          </div>
      <div className="mt-10 flex gap-7 w-full overflow-x-scroll p-5   [scrollbar-width:thin] 
        [scrollbar-color:#ff6900_transparent] 
        [&::-webkit-scrollbar]:w-2 
        [&::-webkit-scrollbar-track]:bg-transparent 
        [&::-webkit-scrollbar-thumb]:bg-orange-500 
        [&::-webkit-scrollbar-thumb]:rounded-ful"
      >
        <DndContext
          sensors={sensors}
          collisionDetection={customCollisionDetection}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={containers.map(c => c.id)}>
            {containers.map(container => (
              <Container key={container.id} id={String(container.id)} title={container.title}>
                <SortableContext items={container.items.map(i => i.candidature_id)}>
                  <div className="flex flex-col gap-y-4 w-[300px]">
                    {container.items.map(item => (
                      <Item key={item.candidature_id} id={item.candidature_id} title={item.title} name={item.name} />
                    ))}
                  </div>
                </SortableContext>
              </Container>
            ))}
          </SortableContext>

          <DragOverlay adjustScale={false}>
            {activeId && activeId.toString().includes("item") && (
              <Item id={activeId} title={findItemTitle(activeId)} name=''  />
            )}
          </DragOverlay>
        </DndContext>
      </div>
    </div>
  )
}
