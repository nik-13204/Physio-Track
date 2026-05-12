import { create } from 'zustand'
import { supabase } from '../lib/supabase'
import { uid } from '../lib/utils'
import { DEFAULT_EXERCISES } from '../lib/defaultData'
import toast from 'react-hot-toast'

export const useAppStore = create((set, get) => ({
  // ── Auth ──────────────────────────────────────────────────
  user: null,
  authLoading: true,

  setUser: (user) => set({ user }),
  setAuthLoading: (authLoading) => set({ authLoading }),

  // ── Data ──────────────────────────────────────────────────
  patients: [],
  appointments: [],
  sessions: [],
  exercises: [],
  dataLoading: false,

  // ── UI State ──────────────────────────────────────────────
  activeTab: 'patients',
  setActiveTab: (activeTab) => set({ activeTab }),

  // ── Load all data ─────────────────────────────────────────
  loadData: async () => {
    const { user } = get()
    if (!user) return
    set({ dataLoading: true })
    try {
      const [pRes, aRes, sRes, eRes] = await Promise.all([
        supabase.from('patients').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('appointments').select('*').eq('user_id', user.id).order('date', { ascending: true }),
        supabase.from('sessions').select('*').eq('user_id', user.id).order('date', { ascending: false }),
        supabase.from('exercises').select('*').eq('user_id', user.id).order('created_at', { ascending: true }),
      ])
      const exercises = eRes.data || []
      // Seed default exercises if user has none
      if (exercises.length === 0) {
        const seeded = DEFAULT_EXERCISES.map((e) => ({ ...e, user_id: user.id }))
        const { data: insertedExercises } = await supabase.from('exercises').insert(seeded).select()
        set({
          patients: pRes.data || [],
          appointments: aRes.data || [],
          sessions: sRes.data || [],
          exercises: insertedExercises || seeded,
        })
      } else {
        set({
          patients: pRes.data || [],
          appointments: aRes.data || [],
          sessions: sRes.data || [],
          exercises,
        })
      }
    } catch (err) {
      console.error('Load data error:', err)
    } finally {
      set({ dataLoading: false })
    }
  },

  // ── PATIENTS ──────────────────────────────────────────────
  addPatient: async (data) => {
    const { user } = get()
    const record = { ...data, id: uid(), user_id: user.id, created_at: new Date().toISOString() }
    const { error } = await supabase.from('patients').insert(record)
    if (error) { toast.error('Failed to add patient'); return false }
    set((s) => ({ patients: [record, ...s.patients] }))
    toast.success('Patient added')
    return true
  },

  updatePatient: async (id, data) => {
    const { error } = await supabase.from('patients').update(data).eq('id', id)
    if (error) { toast.error('Failed to update patient'); return false }
    set((s) => ({ patients: s.patients.map((p) => (p.id === id ? { ...p, ...data } : p)) }))
    toast.success('Patient updated')
    return true
  },

  deletePatient: async (id) => {
    const { error } = await supabase.from('patients').delete().eq('id', id)
    if (error) { toast.error('Failed to delete patient'); return false }
    // Also delete related records
    await supabase.from('appointments').delete().eq('patient_id', id)
    await supabase.from('sessions').delete().eq('patient_id', id)
    set((s) => ({
      patients: s.patients.filter((p) => p.id !== id),
      appointments: s.appointments.filter((a) => a.patient_id !== id),
      sessions: s.sessions.filter((s2) => s2.patient_id !== id),
    }))
    toast.success('Patient deleted')
    return true
  },

  // ── APPOINTMENTS ──────────────────────────────────────────
  addAppointment: async (data) => {
    const { user } = get()
    const record = { ...data, id: uid(), user_id: user.id, created_at: new Date().toISOString() }
    const { error } = await supabase.from('appointments').insert(record)
    if (error) { toast.error('Failed to book appointment'); return false }
    set((s) => ({ appointments: [...s.appointments, record].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)) }))
    toast.success('Appointment booked')
    return true
  },

  updateAppointment: async (id, data) => {
    const { error } = await supabase.from('appointments').update(data).eq('id', id)
    if (error) { toast.error('Failed to update appointment'); return false }
    set((s) => ({ appointments: s.appointments.map((a) => (a.id === id ? { ...a, ...data } : a)) }))
    return true
  },

  updateAppointmentStatus: async (id, status) => {
    const { error } = await supabase.from('appointments').update({ status }).eq('id', id)
    if (error) { toast.error('Failed to update status'); return false }
    set((s) => ({ appointments: s.appointments.map((a) => (a.id === id ? { ...a, status } : a)) }))
    const msg = status === 'completed' ? 'Marked complete ✓' : status === 'cancelled' ? 'Appointment cancelled' : 'Status updated'
    toast.success(msg)
    return true
  },

  // ── SESSIONS ──────────────────────────────────────────────
  addSession: async (data) => {
    const { user } = get()
    const record = { ...data, id: uid(), user_id: user.id, created_at: new Date().toISOString() }
    const { error } = await supabase.from('sessions').insert(record)
    if (error) { toast.error('Failed to save session'); return false }
    set((s) => ({ sessions: [record, ...s.sessions] }))
    toast.success('Session logged')
    return true
  },

  // ── EXERCISES ─────────────────────────────────────────────
  addExercise: async (data) => {
    const { user } = get()
    const record = { ...data, id: uid(), user_id: user.id, created_at: new Date().toISOString() }
    const { error } = await supabase.from('exercises').insert(record)
    if (error) { toast.error('Failed to add exercise'); return false }
    set((s) => ({ exercises: [...s.exercises, record] }))
    toast.success('Exercise added to library')
    return true
  },
}))
