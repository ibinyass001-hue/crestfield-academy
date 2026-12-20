import { useState } from 'react'

import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  FileText,
  GraduationCap,
  Printer,
  Trophy,
  TrendingUp,
  UserRound
} from 'lucide-react'

import './StudentPortal.css'

const student = {
  name: 'Amina Yusuf',
  admissionNumber: 'CFA/2026/001',
  className: 'JSS 2',
  arm: 'A',
  session: '2026/2027',
  term: 'First Term',
  gender: 'Female',
  dateOfBirth: '14 March 2012',
  house: 'Unity House',
  classTeacher: 'Mrs. A. Ibrahim',
  attendance: 94,
  daysPresent: 47,
  totalSchoolDays: 50,
  position: '4th',
  classSize: 32,
  teacherRemark: 'Amina is a hardworking and attentive student. She demonstrates excellent understanding of her subjects. She should continue to maintain this positive attitude.',
  principalRemark: 'A commendable performance. Keep striving for excellence.'
}

const subjects = [
  { name: 'Mathematics', ca: 27, exam: 58 },
  { name: 'English Language', ca: 25, exam: 53 },
  { name: 'Basic Science', ca: 28, exam: 62 },
  { name: 'Social Studies', ca: 26, exam: 56 },
  { name: 'Computer Studies', ca: 29, exam: 65 },
  { name: 'Civic Education', ca: 24, exam: 52 },
  { name: 'Business Studies', ca: 26, exam: 57 },
  { name: 'Basic Technology', ca: 25, exam: 55 }
]

function getGrade(score) {
  if (score >= 70) return 'A'
  if (score >= 60) return 'B'
  if (score >= 50) return 'C'
  if (score >= 45) return 'D'
  if (score >= 40) return 'E'
  return 'F'
}

function getRemark(score) {
  if (score >= 70) return 'Excellent'
  if (score >= 60) return 'Very Good'
  if (score >= 50) return 'Good'
  if (score >= 45) return 'Fair'
  if (score >= 40) return 'Pass'
  return 'Needs Improvement'
}

function StudentPortal() {
  const [view, setView] = useState('dashboard')

  const totalScore = subjects.reduce(
    (total, subject) => total + subject.ca + subject.exam,
    0
  )

  const average = (totalScore / subjects.length).toFixed(1)

  const openView = (nextView) => {
    setView(nextView)
  }

  const goBack = () => {
    setView('dashboard')
  }

  const sections = [
    {
      id: 'profile',
      icon: UserRound,
      title: 'My Profile',
      description: 'View personal information, admission details and class information.',
      label: 'PERSONAL RECORD'
    },
    {
      id: 'results',
      icon: FileText,
      title: 'Academic Results',
      description: 'Check subject scores, grades, academic performance and report card.',
      label: 'ACADEMIC RECORD'
    },
    {
      id: 'attendance',
      icon: CalendarCheck,
      title: 'Attendance',
      description: 'View school attendance and your attendance record for the term.',
      label: 'ATTENDANCE RECORD'
    }
  ]

  return (
    <section className="student-portal section" id="student-portal">
      <div className="container">
        <div className="portal-intro">
          <span className="eyebrow dark">STUDENT PORTAL</span>
          <h2>Welcome to your portal.</h2>
          <p className="section-intro">
            Access your personal information, academic results and attendance records.
          </p>
        </div>

        {view === 'dashboard' && (
          <div className="portal-dashboard">
            <div className="portal-welcome">
              <div>
                <span>CRESTFIELD ACADEMY</span>
                <h3>Everything you need, in one place.</h3>
                <p>Select a section below to access your student records.</p>
              </div>
              <div className="portal-welcome-icon">
                <GraduationCap size={42} />
              </div>
            </div>

            <div className="portal-access-grid">
              {sections.map((section) => {
                const Icon = section.icon

                return (
                  <button
                    type="button"
                    className="portal-access-card"
                    key={section.id}
                    onClick={() => openView(section.id)}
                  >
                    <span className="access-icon">
                      <Icon size={23} />
                    </span>
                    <span className="access-label">{section.label}</span>
                    <strong>{section.title}</strong>
                    <span className="access-description">
                      {section.description}
                    </span>
                    <span className="access-link">
                      View details <ArrowRight size={17} />
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {view !== 'dashboard' && (
          <div className="portal-detail">
            <div className="portal-toolbar">
              <button type="button" onClick={goBack}>
                <ArrowLeft size={17} />
                Back to dashboard
              </button>
              <span>STUDENT PORTAL</span>
            </div>

            {view === 'profile' && (
              <div className="student-card">
                <div className="student-header">
                  <div className="student-identity">
                    <div className="student-photo">
                      <span>AY</span>
                      <small>STUDENT PHOTO</small>
                    </div>
                    <div className="student-heading">
                      <span className="student-label">STUDENT RECORD</span>
                      <h3>{student.name}</h3>
                      <p>{student.admissionNumber}</p>
                      <span className="student-status">
                        <CheckCircle2 size={14} />
                        Active Student
                      </span>
                    </div>
                  </div>

                  <div className="student-session">
                    <span>ACADEMIC SESSION</span>
                    <strong>{student.session}</strong>
                    <small>{student.term}</small>
                  </div>
                </div>

                <div className="student-profile-panel">
                  <div className="student-details">
                    <div className="section-heading">
                      <h4>Personal information</h4>
                    </div>

                    <div className="details-grid">
                      <div><span>Full Name</span><strong>{student.name}</strong></div>
                      <div><span>Admission Number</span><strong>{student.admissionNumber}</strong></div>
                      <div><span>Class</span><strong>{student.className} {student.arm}</strong></div>
                      <div><span>Gender</span><strong>{student.gender}</strong></div>
                      <div><span>Date of Birth</span><strong>{student.dateOfBirth}</strong></div>
                      <div><span>House</span><strong>{student.house}</strong></div>
                      <div><span>Class Teacher</span><strong>{student.classTeacher}</strong></div>
                      <div><span>Academic Session</span><strong>{student.session}</strong></div>
                      <div><span>Current Term</span><strong>{student.term}</strong></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {view === 'results' && (
              <div className="student-card">
                <div className="student-report">
                  <div className="report-school-heading">
                    <div className="report-crest">C</div>
                    <div>
                      <h3>CRESTFIELD ACADEMY</h3>
                      <p>STUDENT TERMINAL ACADEMIC REPORT</p>
                    </div>
                  </div>

                  <div className="report-meta">
                    <div><span>Student</span><strong>{student.name}</strong></div>
                    <div><span>Admission No.</span><strong>{student.admissionNumber}</strong></div>
                    <div><span>Class</span><strong>{student.className} {student.arm}</strong></div>
                    <div><span>Session</span><strong>{student.session}</strong></div>
                    <div><span>Term</span><strong>{student.term}</strong></div>
                    <div><span>Position</span><strong>{student.position} of {student.classSize}</strong></div>
                  </div>

                  <div className="report-table-wrap">
                    <table className="report-table">
                      <thead>
                        <tr>
                          <th>Subject</th>
                          <th>CA (30)</th>
                          <th>Exam (70)</th>
                          <th>Total (100)</th>
                          <th>Grade</th>
                          <th>Remark</th>
                        </tr>
                      </thead>
                      <tbody>
                        {subjects.map((subject) => {
                          const total = subject.ca + subject.exam

                          return (
                            <tr key={subject.name}>
                              <td>{subject.name}</td>
                              <td>{subject.ca}</td>
                              <td>{subject.exam}</td>
                              <td><strong>{total}</strong></td>
                              <td><span className="grade-pill">{getGrade(total)}</span></td>
                              <td>{getRemark(total)}</td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>

                  <div className="report-summary">
                    <div><span>Overall Average</span><strong>{average}%</strong></div>
                    <div><span>Class Position</span><strong>{student.position}</strong></div>
                    <div><span>Attendance</span><strong>{student.attendance}%</strong></div>
                  </div>

                  <div className="report-remarks">
                    <div>
                      <strong>Class Teacher's Remarks</strong>
                      <p>{student.teacherRemark}</p>
                    </div>
                    <div>
                      <strong>Principal's Remarks</strong>
                      <p>{student.principalRemark}</p>
                    </div>
                  </div>

                  <div className="report-signatures">
                    <div><span>Class Teacher's Signature</span></div>
                    <div><span>Principal's Signature</span></div>
                  </div>

                  <button
                    type="button"
                    className="report-print"
                    onClick={() => window.print()}
                  >
                    <Printer size={17} />
                    Print Academic Report
                  </button>
                </div>
              </div>
            )}

            {view === 'attendance' && (
              <div className="student-card attendance-card">
                <div className="attendance-header">
                  <div className="attendance-heading-icon">
                    <CalendarCheck size={27} />
                  </div>
                  <div>
                    <span>ATTENDANCE RECORD</span>
                    <h3>Attendance overview</h3>
                    <p>{student.term}, {student.session}</p>
                  </div>
                </div>

                <div className="attendance-main">
                  <div className="attendance-percentage">
                    <strong>{student.attendance}%</strong>
                    <span>Attendance rate</span>
                  </div>

                  <div className="attendance-track">
                    <div style={{ width: `${student.attendance}%` }} />
                  </div>

                  <div className="attendance-stats">
                    <div>
                      <CheckCircle2 size={20} />
                      <strong>{student.daysPresent}</strong>
                      <span>Days present</span>
                    </div>
                    <div>
                      <CalendarCheck size={20} />
                      <strong>{student.totalSchoolDays}</strong>
                      <span>Total school days</span>
                    </div>
                    <div>
                      <TrendingUp size={20} />
                      <strong>{student.totalSchoolDays - student.daysPresent}</strong>
                      <span>Days absent</span>
                    </div>
                  </div>
                </div>

                <div className="attendance-note">
                  <BookOpen size={19} />
                  <p>
                    Consistent attendance supports learning and academic progress.
                    Keep aiming for excellent attendance throughout the term.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        <p className="portal-disclaimer">
          Demonstration portal. Student information and academic records shown are sample data.
        </p>
      </div>
    </section>
  )
}

export default StudentPortal
