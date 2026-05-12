import React, { useState, useEffect } from 'react'
import { FiClipboard } from 'react-icons/fi'
import { useAppStore } from '../../store/appStore'
import { SearchBar, EmptyState, Card } from '../ui'
import { SessionFormModal } from './SessionFormModal'
import { formatDate, painColor } from '../../lib/utils'

export function SessionsSection({ prePatientId, onClear }) {
  const sessions = useAppStore((s) => s.sessions)
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [sessionPatientId, setSessionPatientId] = useState(null)

  useEffect(() => {
    if (prePatientId) {
      setSessionPatientId(prePatientId)
      setShowForm(true)
      if (onClear) onClear()
    }
  }, [prePatientId])

  const filtered = sessions
    .filter((s) => !search || s.patient_name?.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => b.date.localeCompare(a.date))

  const openLog = (patientId = null) => {
    setSessionPatientId(patientId)
    setShowForm(true)
  }

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-3.5">
        <h2 className="font-display text-xl">Sessions</h2>
        <button
          onClick={() => openLog()}
          className="px-3 py-1.5 bg-[#0f766e] text-white text-xs font-semibold rounded-lg"
        >
          + Log
        </button>
      </div>

      <SearchBar value={search} onChange={setSearch} placeholder="Search by patient..." />

      {filtered.length === 0 ? (
        <EmptyState icon={FiClipboard} title="No sessions logged" sub="Tap + Log after each session" />
      ) : (
        filtered.map((s) => {
          const pc = s.pain !== null && s.pain !== undefined ? painColor(s.pain) : null
          return (
            <Card key={s.id}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-[15px] font-semibold">{s.patient_name}</div>
                  <div className="text-xs text-[#94a3b8] mt-0.5">
                    {formatDate(s.date)} · Session #{s.session_num || '?'}
                  </div>
                </div>
                {pc && (
                  <div style={{ color: pc }} className="text-xl font-extrabold leading-none">
                    {s.pain}
                    <span className="text-[11px] font-normal text-[#94a3b8]">/10</span>
                  </div>
                )}
              </div>
              {s.exercises && s.exercises.length > 0 && (
                <div className="mb-2">
                  <div className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-wide mb-1">Exercises</div>
                  <div className="text-[13px] text-[#0f766e]">{s.exercises.join(' · ')}</div>
                </div>
              )}
              {s.progress && (
                <div className="mb-2">
                  <div className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-wide mb-1">Progress</div>
                  <div className="text-[13px]">{s.progress}</div>
                </div>
              )}
              {s.next_plan && (
                <div className="p-2 bg-[#ccfbf1] rounded-lg">
                  <div className="text-[11px] font-semibold text-[#134e4a] uppercase tracking-wide">Next Session Plan</div>
                  <div className="text-[13px] text-[#134e4a] mt-0.5">{s.next_plan}</div>
                </div>
              )}
              {s.rating ? (
                <div className="mt-2 text-sm">
                  {'★'.repeat(s.rating)}{'☆'.repeat(5 - s.rating)}
                </div>
              ) : null}
            </Card>
          )
        })
      )}

      <SessionFormModal
        prePatientId={sessionPatientId}
        open={showForm}
        onClose={() => { setShowForm(false); setSessionPatientId(null) }}
      />
    </div>
  )
}
