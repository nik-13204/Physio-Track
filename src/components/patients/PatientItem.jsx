import React from 'react'
import { Avatar } from '../ui'
import { useAppStore } from '../../store/appStore'

export function PatientItem({ patient, onClick }) {
  const sessions = useAppStore((s) => s.sessions)
  const sessionCount = sessions.filter((s) => s.patient_id === patient.id).length

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl px-4 py-3.5 mb-2.5 border border-[#e2e8f0] flex items-center gap-3 cursor-pointer active:scale-[0.98] transition-transform"
      style={{ boxShadow: 'var(--shadow)' }}
    >
      <Avatar name={patient.name} />
      <div className="flex-1 min-w-0">
        <div className="text-[15px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis text-[#0f172a]">
          {patient.name}
        </div>
        <div className="text-xs text-[#475569] mt-0.5">
          {patient.diagnosis || patient.treatment_area || 'No diagnosis'} · {sessionCount} session{sessionCount !== 1 ? 's' : ''}
        </div>
      </div>
      <span
        className={`text-[10px] font-semibold px-2 py-1 rounded-full flex-shrink-0 ${
          patient.active === false
            ? 'bg-slate-100 text-[#94a3b8]'
            : 'bg-[#ccfbf1] text-[#134e4a]'
        }`}
      >
        {patient.active === false ? 'Inactive' : 'Active'}
      </span>
    </div>
  )
}
