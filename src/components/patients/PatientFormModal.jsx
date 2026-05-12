import React, { useState, useEffect } from 'react'
import { Modal } from '../ui/Modal'
import { Button, Input, Select, Textarea, FormGroup, FormRow, ToggleRow } from '../ui'
import { useAppStore } from '../../store/appStore'

const EMPTY = {
  name: '', age: '', gender: '', phone: '',
  diagnosis: '', treatment_area: '', referred_by: '',
  notes: '', allow_reschedule: true, active: true,
}

export function PatientFormModal({ patient, open, onClose }) {
  const addPatient = useAppStore((s) => s.addPatient)
  const updatePatient = useAppStore((s) => s.updatePatient)
  const [form, setForm] = useState(EMPTY)

  useEffect(() => {
    if (patient) {
      setForm({
        name: patient.name || '',
        age: patient.age || '',
        gender: patient.gender || '',
        phone: patient.phone || '',
        diagnosis: patient.diagnosis || '',
        treatment_area: patient.treatment_area || '',
        referred_by: patient.referred_by || '',
        notes: patient.notes || '',
        allow_reschedule: patient.allow_reschedule !== false,
        active: patient.active !== false,
      })
    } else {
      setForm(EMPTY)
    }
  }, [patient, open])

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }))

  const handleSave = async () => {
    if (!form.name.trim()) { alert('Please enter patient name'); return }
    const data = {
      name: form.name.trim(),
      age: form.age || null,
      gender: form.gender || null,
      phone: form.phone.trim() || null,
      diagnosis: form.diagnosis.trim() || null,
      treatment_area: form.treatment_area || null,
      referred_by: form.referred_by.trim() || null,
      notes: form.notes.trim() || null,
      allow_reschedule: form.allow_reschedule,
      active: form.active,
    }
    const ok = patient ? await updatePatient(patient.id, data) : await addPatient(data)
    if (ok) onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title={patient ? 'Edit Patient' : 'Add Patient'}>
      <FormGroup label="Full Name *">
        <Input value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Rajesh Sharma" />
      </FormGroup>
      <FormRow>
        <FormGroup label="Age">
          <Input type="number" value={form.age} onChange={(e) => set('age', e.target.value)} placeholder="35" />
        </FormGroup>
        <FormGroup label="Gender">
          <Select value={form.gender} onChange={(e) => set('gender', e.target.value)}>
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </Select>
        </FormGroup>
      </FormRow>
      <FormGroup label="Mobile Number *">
        <Input type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+91 98765 43210" />
      </FormGroup>
      <FormGroup label="Diagnosis / Condition">
        <Input value={form.diagnosis} onChange={(e) => set('diagnosis', e.target.value)} placeholder="e.g. Lumbar spondylosis" />
      </FormGroup>
      <FormGroup label="Treatment Area">
        <Select value={form.treatment_area} onChange={(e) => set('treatment_area', e.target.value)}>
          <option value="">Select area</option>
          {['Neck','Shoulder','Upper Back','Lower Back','Hip','Knee','Ankle/Foot','Wrist/Hand','Elbow','Full Body','Other'].map((a) => (
            <option key={a}>{a}</option>
          ))}
        </Select>
      </FormGroup>
      <FormGroup label="Referred By">
        <Input value={form.referred_by} onChange={(e) => set('referred_by', e.target.value)} placeholder="Doctor name or self" />
      </FormGroup>
      <FormGroup label="Notes">
        <Textarea value={form.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Any special notes, allergies, precautions..." />
      </FormGroup>
      <ToggleRow
        label="Allow Self Rescheduling"
        sub="Patient can reschedule their own appointments"
        checked={form.allow_reschedule}
        onChange={(v) => set('allow_reschedule', v)}
      />
      <ToggleRow
        label="Active Patient"
        sub="Uncheck to mark as discharged"
        checked={form.active}
        onChange={(v) => set('active', v)}
      />
      <div className="flex gap-2.5 mt-2">
        <Button variant="outline" full onClick={onClose}>Cancel</Button>
        <Button full onClick={handleSave}>Save Patient</Button>
      </div>
    </Modal>
  )
}
