
interface TechProps {
    tech:{
        color:string;
        icon:string;
        name:string;
        category:string;
    }
}

export const ReviewCard = ({ tech } : TechProps) => {
  return (
    <div key={tech.name} className="flex-shrink-0 group cursor-pointer">
        <div className="relative">
            <div
            className={`absolute inset-0 bg-gradient-to-br ${tech.color} rounded-xl blur-md opacity-50 group-hover:opacity-100 transition-opacity`}
            />
            <div className="relative bg-gradient-to-br from-[#1A3A52]/80 to-[#0F2942]/90 backdrop-blur-sm border border-blue-400/30 group-hover:border-[#FF7A00] rounded-xl p-4 transition-all duration-300 w-48 h-28">
            <div className="flex items-center gap-3 h-full">
                <div className="text-3xl">{tech.icon}</div>
                <div className="flex-1">
                    <h3 className="text-white font-bold text-base mb-1 group-hover:text-[#FF7A00] transition-colors">
                        {tech.name}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">{tech.category}</p>
                </div>
            </div>
            </div>
        </div>
    </div>
  )
}