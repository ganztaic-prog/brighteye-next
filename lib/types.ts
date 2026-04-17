export type RiskLevel = 'High' | 'Med' | 'Low'
export type PatientStatus = 'Complete' | 'Pending Review' | 'In Progress' | 'Flagged'
export type DoctorStatus = 'Available' | 'In Consult' | 'In Surgery' | 'Off Duty'
export type AppointmentStatus = 'Confirmed' | 'Pending' | 'Scheduled' | 'Cancelled'

export interface Patient {
  id: string
  name: string
  age: number
  dept: string
  lastScan: string
  risk: RiskLevel
  status: PatientStatus
  avatarInitials: string
  avatarBg: string
  avatarColor: string
}

export interface Doctor {
  initials: string
  name: string
  dept: string
  patients: number
  status: DoctorStatus
  avatarBg: string
  avatarColor: string
}

export interface DiagnosisCase {
  scanId: string
  patientName: string
  patientId: string
  age: number
  disease: string
  confidence: number
  risk: RiskLevel
  scanType: string
  hospital: string
  findings: string
  recommendation: string
}

export interface QueueItem {
  scanId: string
  hospital: string
  scanType: string
  progress: number
  barColor: string
  avatarBg: string
  avatarColor: string
  statusText: string
}

export interface Appointment {
  date: string
  month: string
  dayOfWeek: string
  time: string
  doctor: string
  type: string
  patient: string
  room: string
  status: AppointmentStatus
}
