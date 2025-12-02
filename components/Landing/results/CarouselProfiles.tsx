import React from 'react'

const profiles =[
  "Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "DevOps Engineer",
  "Data Engineer",
  "ML Engineer",
  "QA Automation",
  "Mobile Developer",
  "Cloud Architect",
  "Product Manager",
  "UI/UX Designer",
  "Tech Lead",
  "Scrum Master",
  "Data Scientist",
  "Site Reliability Engineer",
  "Security Engineer",
  "Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "DevOps Engineer",
  "Data Engineer",
  "ML Engineer",
  "QA Automation",
  "Mobile Developer",
  "Cloud Architect",
  "Product Manager",
  "UI/UX Designer",
  "Tech Lead",
  "Scrum Master",
  "Data Scientist",
  "Site Reliability Engineer",
  "Security Engineer",
]

export const CarouselProfiles = () => {
  return (
    <div className="relative bg-linear-to-r from-[#FF7A00] via-orange-500 to-[#FF7A00] py-4 overflow-hidden w-[90%] mx-auto">
        <div className="flex animate-[scroll-right_30s_linear_infinite]">
        {profiles.map((role, index) => (
            <div key={index} className="flex items-center shrink-0 px-6">
            <span className="text-white font-semibold text-sm md:text-base whitespace-nowrap">{role}</span>
            <span className="mx-6 text-white/60">★</span>
            </div>
        ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-linear-to-r from-[#00122B] to-transparent"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-linear-to-l from-[#00122B] to-transparent"></div>
    </div>
  )
}
