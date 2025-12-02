import { UniqueIdentifier } from '@dnd-kit/core';
import { useSortable } from '@dnd-kit/sortable';
import React, { useState } from 'react';
import { CSS } from '@dnd-kit/utilities';
import clsx from 'clsx';
import { CandidateProfileModal } from './CandidateProfileModal';
import { Eye } from '../../componentes/icons/Eye';
import { useSessionStore } from '../../zustand/session';
import api from '../../zustand/interceptor';
import { ProfileLimitModal } from '../../componentes/ProfileLimitModal';


type ItemsType = {
  id: UniqueIdentifier;
  title: string;
  name:string
};


export const Item = ({ id, title, name }: ItemsType) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: id,
    data: {
      type: 'item',
    },
  });
  const [isOpen, setIsOpen] = useState(false)
  const {viewsProfiles, setViewsProfiles, company_id} = useSessionStore()
  const [limitViews, setLimitViews] = useState<boolean>(false)

  const viewsProfileArray:[string] = JSON.parse(viewsProfiles)

  const addViewsProfile = async(id:string) =>{

    if (viewsProfileArray.some(profile => profile === id)) {
      return
    }

    viewsProfileArray.push(id)

    const viewsProfileString = JSON.stringify(viewsProfileArray)

    const res = await api.post(`/api/v1/company/viewsProfile`,{
      idCompany: company_id,
      profiles:viewsProfileString
    })

    setViewsProfiles(res.data.data)
    
  }
 
  const onClose = () =>{
    setIsOpen(!isOpen)
  }

  const handleEyeClick = () => {
    const idProfile = String(id).split('-')[1];

    const yaVisto = viewsProfileArray.some(
      (view: string) => view === idProfile
    );

    if (yaVisto) {
      addViewsProfile(idProfile);
      setIsOpen(true);
      return; 
    }

    if (JSON.parse(viewsProfiles).length >= 5) {
      setLimitViews(true)
      return;
    }
  }

  return (
    <div 
      style={{
        transition,
        transform: CSS.Translate.toString(transform),
      }}
      className={clsx(
        ' bg-slate-800 shadow-md rounded-2xl border-none flex py-1 cursor-move h-[100px] relative',
        isDragging && 'opacity-50',
      )}
          data-id={id}
      ref={setNodeRef}
      {...attributes}
    >
      <p
        className="absolute right-2 bottom-[35%] text-xs text-black w-[15%] py-1 flex justify-center items-center bg-white rounded-xl  cursor-pointer"
        onClick={handleEyeClick}

      >
        <Eye />
      </p>

        <div

          {...listeners}
          className='py-2 w-[80%]'
        >
          <div className="flex items-center h-full px-2 justify-between text-white select-none w-full gap-1" >
            <div className=' w-full'>
              <p className='px-2 w-[80%] text-sm sm:text-base overflow-hidden text-ellipsis line-clamp-2'>{viewsProfileArray.some(el=> el == String(id).split("-")[1]) ? name : title }</p>
            </div>

          </div>


        </div>
            {
              isOpen &&
              <CandidateProfileModal isOpen={isOpen} onClose={onClose} candidateId={String(id).split("-")[1]} />
            }

            {
              limitViews &&
              <ProfileLimitModal setLimitViews={setLimitViews} />
            }

    </div>
  );
};


