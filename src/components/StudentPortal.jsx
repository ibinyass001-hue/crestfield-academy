import { useState } from 'react'
import {
  UserRound,
  FileText,
  Printer,
  GraduationCap,
  CalendarCheck,
  Trophy,
  TrendingUp,
  BookOpen,
  CheckCircle2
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
  const [activeTab, setActiveTab] = useState('profile')

  const totalScore = subjects.reduce(
    (total, subject) => total + subject.ca + subject.exam,
    0
  )

  const average = (totalScore / subjects.length).toFixed(1)

  return (
    <section className="student-portal section" id="student-portal">
      <div className="container">
        <div className="portal-intro">
          <span className="eyebrow dark">STUDENT PORTAL</span>
          <h2>Student dashboard.</h2>
          <p className="section-intro">
            A complete view of student information, attendance and academic progress.
          </p>
        </div>

        <div className="portal-tabs">
          <button
            type="button"
            className={activeTab === 'profile' ? 'active' : ''}
            onClick={() => setActiveTab('profile')}
          >
            <UserRound size={18} />
            Student Profile
          </button>

          <button
            type="button"
            className={activeTab === 'report' ? 'active' : ''}
            onClick={() => setActiveTab('report')}
          >
            <FileText size={18} />
            Academic Report
          </button>
        </div>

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

          {activeTab === 'profile' && (
            <div className="student-profile-panel">
              <div className="student-metrics">
                <article className="student-metric">
                  <span className="metric-icon"><TrendingUp size={20} /></span>
                  <small>Academic Average</small>
                  <strong>{average}%</strong>
                  <span>Current term</span>
                </article>

                <article className="student-metric">
                  <span className="metric-icon"><CalendarCheck size={20} /></span>
                  <small>Attendance</small>
                  <strong>{student.attendance}%</strong>
                  <span>{student.daysPresent} of {student.totalSchoolDays} days</span>
                </article>

                <article className="student-metric">
                  <span className="metric-icon"><Trophy size={20} /></span>
                  <small>Class Position</small>
                  <strong>{student.position}</strong>
                  <span>Out of {student.classSize} students</span>
                </article>

                <article className="student-metric">
                  <span className="metric-icon"><BookOpen size={20} /></span>
                  <small>Subjects</small>
                  <strong>{subjects.length}</strong>
                  <span>Registered subjects</span>
                </article>
              </div>

              <div className="attendance-section">
                <div className="section-heading">
                  <h4>Attendance overview</h4>
                  <strong>{student.attendance}%</strong>
                </div>

                <div className="attendance-track">
                  <div style={{ width: `${student.attendance}%` }} />
                </div>

                <p>
                  Present for {student.daysPresent} out of {student.totalSchoolDays} school days.
                </p>
              </div>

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
                </div>
              </div>
            </div>
          )}

          {activeTab === 'report' && (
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
          )}
        </div>

        <p className="portal-disclaimer">
          Demonstration portal. Student information and academic results are sample data.
        </p>
      </div>
    </section>
  )
}

export default StudentPortal
