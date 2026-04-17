import type { Patient, Doctor, DiagnosisCase, QueueItem, Appointment } from './types'

export const PATIENTS: Patient[] = [
  { id: 'PT-9950', name: 'Kim Minjun',   age: 52, dept: 'Retina',   lastScan: '2025-04-16', risk: 'High', status: 'Pending Review', avatarInitials: 'KM', avatarBg: '#dbeafe', avatarColor: '#1e40af' },
  { id: 'PT-9948', name: 'Lee Suji',     age: 67, dept: 'Glaucoma', lastScan: '2025-04-16', risk: 'High', status: 'Flagged',        avatarInitials: 'LS', avatarBg: '#fce7f3', avatarColor: '#9d174d' },
  { id: 'PT-9945', name: 'Park Junho',   age: 38, dept: 'Ophth.',   lastScan: '2025-04-15', risk: 'Low',  status: 'Complete',       avatarInitials: 'PJ', avatarBg: '#d1fae5', avatarColor: '#065f46' },
  { id: 'PT-9941', name: 'Choi Areum',   age: 44, dept: 'Cornea',   lastScan: '2025-04-15', risk: 'Med',  status: 'In Progress',    avatarInitials: 'CA', avatarBg: '#fef3c7', avatarColor: '#92400e' },
  { id: 'PT-9938', name: 'Jung Dawon',   age: 71, dept: 'Retina',   lastScan: '2025-04-14', risk: 'High', status: 'Pending Review', avatarInitials: 'JD', avatarBg: '#ede9fe', avatarColor: '#5b21b6' },
  { id: 'PT-9935', name: 'Oh Seungho',   age: 29, dept: 'Ophth.',   lastScan: '2025-04-14', risk: 'Low',  status: 'Complete',       avatarInitials: 'OS', avatarBg: '#d1fae5', avatarColor: '#065f46' },
  { id: 'PT-9930', name: 'Yoon Jisoo',   age: 58, dept: 'Glaucoma', lastScan: '2025-04-13', risk: 'Med',  status: 'In Progress',    avatarInitials: 'YJ', avatarBg: '#fef3c7', avatarColor: '#92400e' },
  { id: 'PT-9926', name: 'Han Minji',    age: 63, dept: 'Retina',   lastScan: '2025-04-13', risk: 'High', status: 'Flagged',        avatarInitials: 'HM', avatarBg: '#fce7f3', avatarColor: '#9d174d' },
  { id: 'PT-9920', name: 'Shin Yujin',   age: 47, dept: 'Cornea',   lastScan: '2025-04-12', risk: 'Low',  status: 'Complete',       avatarInitials: 'SY', avatarBg: '#d1fae5', avatarColor: '#065f46' },
  { id: 'PT-9915', name: 'Im Donghyun',  age: 55, dept: 'Retina',   lastScan: '2025-04-12', risk: 'Med',  status: 'Pending Review', avatarInitials: 'ID', avatarBg: '#dbeafe', avatarColor: '#1e40af' },
]

export const DOCTORS: Doctor[] = [
  { initials: 'KS', name: 'Dr. Kim Seojun',   dept: 'Retina',   patients: 14, status: 'Available',  avatarBg: '#dbeafe', avatarColor: '#1e40af' },
  { initials: 'PJ', name: 'Dr. Park Jiyeon',  dept: 'Glaucoma', patients: 11, status: 'In Consult', avatarBg: '#d1fae5', avatarColor: '#065f46' },
  { initials: 'LH', name: 'Dr. Lee Hyunwoo',  dept: 'Ophth.',   patients: 18, status: 'Available',  avatarBg: '#ede9fe', avatarColor: '#5b21b6' },
  { initials: 'CY', name: 'Dr. Choi Yuna',    dept: 'Cornea',   patients: 9,  status: 'In Surgery', avatarBg: '#fce7f3', avatarColor: '#9d174d' },
  { initials: 'OS', name: 'Dr. Oh Sungmin',   dept: 'Retina',   patients: 7,  status: 'Available',  avatarBg: '#fef3c7', avatarColor: '#92400e' },
]

export const DIAGNOSIS_CASES: DiagnosisCase[] = [
  {
    scanId: '#8829-A', patientName: 'Kim Minjun', patientId: 'PT-9950', age: 52,
    disease: 'Proliferative Diabetic Retinopathy', confidence: 96, risk: 'High',
    scanType: 'OCT Macula', hospital: 'Seoul National Hospital',
    findings: 'Severe neovascularization detected in the superior arcade region. Active fibrovascular proliferation observed. High risk of vitreous hemorrhage.',
    recommendation: 'Immediate laser photocoagulation or anti-VEGF injection. Refer to vitreoretinal surgeon.',
  },
  {
    scanId: '#8830-F', patientName: 'Lee Suji', patientId: 'PT-9948', age: 67,
    disease: 'AMD — Geographic Atrophy', confidence: 91, risk: 'High',
    scanType: 'Fundus + OCT', hospital: 'Busan Eye Clinic',
    findings: 'Progressive geographic atrophy with central vision involvement. Drusen deposits visible bilaterally. No signs of neovascularization at present.',
    recommendation: 'Anti-oxidant supplements (AREDS2). 3-month follow-up OCT. Patient education on self-monitoring.',
  },
  {
    scanId: '#8831-C', patientName: 'Park Junho', patientId: 'PT-9941', age: 38,
    disease: 'Glaucoma Suspect', confidence: 82, risk: 'Med',
    scanType: 'Visual Field + OCT', hospital: 'Global Health Clinic',
    findings: 'Mild RNFL thinning in inferior nasal sector. IOP borderline at 21mmHg. Optic disc C/D ratio 0.65.',
    recommendation: 'Repeat visual field test in 6 weeks. Consider tonometry. Low threshold for treatment initiation.',
  },
  {
    scanId: '#8832-A', patientName: 'Choi Areum', patientId: 'PT-9945', age: 44,
    disease: 'Central Serous Retinopathy', confidence: 94, risk: 'Med',
    scanType: 'OCT Macula', hospital: 'Wonju Bright Eye',
    findings: 'Subfoveal fluid accumulation with neurosensory retinal detachment. Point of leakage identified at superior fovea margin.',
    recommendation: 'Observation 3 months. Reduce stress factors. Consider low-dose eplerenone if persists.',
  },
]

export const AI_QUEUE: QueueItem[] = [
  { scanId: '#8829-A', hospital: 'Seoul Nat. Hospital', scanType: 'OCT Macula',  progress: 78, barColor: '#3b82f6', avatarBg: '#dbeafe', avatarColor: '#2563eb', statusText: 'Analyzing retinal layers...' },
  { scanId: '#8830-F', hospital: 'Busan Eye Clinic',    scanType: 'Fundus Photo', progress: 42, barColor: '#10b981', avatarBg: '#d1fae5', avatarColor: '#059669', statusText: 'Identifying microaneurysms...' },
  { scanId: '#8831-C', hospital: 'Global Health',       scanType: 'Multimodal',   progress: 15, barColor: '#8b5cf6', avatarBg: '#ede9fe', avatarColor: '#7c3aed', statusText: 'Initializing model weights...' },
  { scanId: '#8832-A', hospital: 'Wonju Bright Eye',    scanType: 'Visual Field', progress: 61, barColor: '#f59e0b', avatarBg: '#fef3c7', avatarColor: '#92400e', statusText: 'Mapping scotoma regions...' },
]

export const APPOINTMENTS: Appointment[] = [
  { date: '24', month: 'APR', dayOfWeek: 'Thu', time: '10:30', doctor: 'Dr. Kim Seojun',  type: 'Follow-up OCT Scan',   patient: 'PT-9950 Kim Minjun',  room: '3F-12', status: 'Confirmed' },
  { date: '24', month: 'APR', dayOfWeek: 'Thu', time: '11:00', doctor: 'Dr. Lee Hyunwoo', type: 'New Patient Exam',      patient: 'PT-9951 Ryu Jinseo',  room: '2F-08', status: 'Confirmed' },
  { date: '24', month: 'APR', dayOfWeek: 'Thu', time: '14:00', doctor: 'Dr. Park Jiyeon', type: 'Glaucoma Follow-up',    patient: 'PT-9938 Jung Dawon',  room: '4F-03', status: 'Confirmed' },
  { date: '25', month: 'APR', dayOfWeek: 'Fri', time: '09:30', doctor: 'Dr. Kim Seojun',  type: 'Post-Op Check',         patient: 'PT-9945 Park Junho',  room: '3F-12', status: 'Pending' },
  { date: '25', month: 'APR', dayOfWeek: 'Fri', time: '10:00', doctor: 'Dr. Choi Yuna',   type: 'Corneal Mapping',       patient: 'PT-9941 Choi Areum',  room: '1F-05', status: 'Pending' },
  { date: '28', month: 'APR', dayOfWeek: 'Mon', time: '13:00', doctor: 'Dr. Oh Sungmin',  type: 'Retina Evaluation',     patient: 'PT-9948 Lee Suji',    room: '3F-11', status: 'Scheduled' },
  { date: '29', month: 'APR', dayOfWeek: 'Tue', time: '15:00', doctor: 'Dr. Lee Hyunwoo', type: 'Visual Field Test',     patient: 'PT-9930 Yoon Jisoo',  room: '2F-09', status: 'Scheduled' },
]
