import React from 'react'
import { TableHeaderColumn } from './TableHeaderColumn'
import { TableSectionHeader } from './TableSectionHeader'
import { TableRow } from './TableRow'
import { TableCheckmark } from './TableCheckmark'

interface ContainerCompareProps {
    height: number | null;
}

export const ContainerCompare = ({ height }: ContainerCompareProps) => {
  return (
    <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Why Choose Azkait Staffing?</h2>
          <p className="text-gray-300 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Compare our nearshore staffing model with traditional agencies and freelancers
          </p>
        </div>

        {/* Comparison Table */}
        <div className={height && height < 800 ? ` overflow-y-auto h-[70dvh] overflow-x-auto` : 'overflow-x-auto'}>
            <div className="min-w-[700px] bg-linear-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-sm rounded-2xl border border-blue-500/20 overflow-hidden">
                {/* Table Header */}
                <div className="grid grid-cols-4 bg-linear-to-r from-slate-800/90 to-slate-900/90 border-b border-blue-400/30">
                    <div className="p-4 md:p-4"></div>
                    <TableHeaderColumn title="AZKAIT" isHighlighted={true} />
                    <TableHeaderColumn title="Traditional Staffing" />
                    <TableHeaderColumn title="Freelancers" />
                </div>

                {/* SPEED Section */}
                <div className="border-b border-blue-400/20">
                  <TableSectionHeader title="Speed" color="orange" />

                  <TableRow 
                    label="Time to shortlist"
                    azkaitValue="72 hours"
                    traditionalValue="Weeks / months"
                    freelancerValue="Days (unverified)"
                  />

                  <TableRow 
                    label="Pre-screened candidates"
                    azkaitValue={<TableCheckmark checked={true} />}
                    traditionalValue={<TableCheckmark checked={false} />}
                    freelancerValue={<TableCheckmark checked={false} />}
                  />

                  <TableRow 
                    label="Matching accuracy"
                    azkaitValue={<p className="text-white font-semibold text-sm">High (AI + human)</p>}
                    traditionalValue="Medium"
                    freelancerValue="Low"
                    isLastInSection={true}
                  />
                </div>

                {/* QUALITY Section */}
                <div className="border-b border-blue-400/20">
                  <TableSectionHeader title="Quality" color="cyan" />

                  <TableRow 
                    label="Tech-specialized recruiting"
                    azkaitValue={<TableCheckmark checked={true} />}
                    traditionalValue={<TableCheckmark checked={false} />}
                    freelancerValue={<TableCheckmark checked={false} />}
                  />

                  <TableRow 
                    label="Vetted talent"
                    azkaitValue={<p className="text-white font-semibold text-sm">Fully validated</p>}
                    traditionalValue="Basic screening"
                    freelancerValue="None"
                  />

                  <TableRow 
                    label="Timezone alignment"
                    azkaitValue={<TableCheckmark checked={true} />}
                    traditionalValue="Not guaranteed"
                    freelancerValue="Sometimes"
                    isLastInSection={true}
                  />
                </div>

                {/* OPERATIONS & COMPLIANCE Section */}
                <div className="border-b border-blue-400/20">
                  <TableSectionHeader title="Operations & Compliance" color="purple" />

                  <TableRow 
                    label="Payroll administration"
                    azkaitValue={<p className="text-white font-semibold text-sm">Included</p>}
                    traditionalValue="Additional cost"
                    freelancerValue={<TableCheckmark checked={false} />}
                  />

                  <TableRow 
                    label="Legal compliance"
                    azkaitValue={<p className="text-white font-semibold text-sm">LATAM-wide</p>}
                    traditionalValue="Country-limited"
                    freelancerValue={<TableCheckmark checked={false} />}
                  />

                  <TableRow 
                    label="Replacement guarantee"
                    azkaitValue={<TableCheckmark checked={true} />}
                    traditionalValue="Limited"
                    freelancerValue={<TableCheckmark checked={false} />}
                    isLastInSection={true}
                  />
                </div>
            </div>
        </div>

        {/* CTA Below Table
        <div className="text-center mt-8 md:mt-12">
          <button className="bg-linear-to-r from-orange-500 to-orange-400 text-white px-8 py-4 rounded-full text-base md:text-lg font-semibold hover:shadow-[0_0_30px_rgba(255,122,0,0.5)] transition-all duration-300 hover:scale-105">
            Start Hiring with Azkait
          </button>
        </div> */}
      </div>
  )
}
