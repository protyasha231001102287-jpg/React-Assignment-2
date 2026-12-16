import Footer from './components/Footer'
import Header from './components/Header'
import StudentList from './components/StudentList'
import type { Student } from './types'

const students: Student[] = [
  {
    name: 'Aarav Sharma',
    rollNumber: 'CS2024001',
    department: 'Computer Science',
    semester: 4,
    cgpa: 3.92,
    photo: 'https://i.pravatar.cc/160?img=12',
  },
  {
    name: 'Maya Patel',
    rollNumber: 'EC2024014',
    department: 'Electronics',
    semester: 4,
    cgpa: 3.78,
    photo: 'https://i.pravatar.cc/160?img=47',
  },
  {
    name: 'Rohan Mehta',
    rollNumber: 'ME2024022',
    department: 'Mechanical',
    semester: 6,
    cgpa: 3.54,
    photo: 'https://i.pravatar.cc/160?img=13',
  },
  {
    name: 'Ananya Iyer',
    rollNumber: 'CS2024036',
    department: 'Computer Science',
    semester: 2,
    cgpa: 3.96,
    photo: 'https://i.pravatar.cc/160?img=44',
  },
  {
    name: 'Kabir Singh',
    rollNumber: 'CV2024041',
    department: 'Civil Engineering',
    semester: 6,
    cgpa: 3.41,
    photo: 'https://i.pravatar.cc/160?img=60',
  },
  {
    name: 'Diya Nair',
    rollNumber: 'EC2024053',
    department: 'Electronics',
    semester: 2,
    cgpa: 3.83,
    photo: 'https://i.pravatar.cc/160?img=49',
  },
  {
    name: 'Ishaan Kapoor',
    rollNumber: 'ME2024068',
    department: 'Mechanical',
    semester: 4,
    cgpa: 3.67,
    photo: 'https://i.pravatar.cc/160?img=14',
  },
  {
    name: 'Zara Khan',
    rollNumber: 'CS2024075',
    department: 'Computer Science',
    semester: 6,
    cgpa: 3.88,
    photo: 'https://i.pravatar.cc/160?img=45',
  },
]

const departments = new Set(students.map((student) => student.department))

function App() {
  return (
    <div className="app-shell" id="top">
      <Header studentCount={students.length} />
      <main className="page-content">
        <section className="page-intro" aria-labelledby="page-title">
          <div className="intro-copy">
            <p className="eyebrow">CAMPUS DIRECTORY</p>
            <h1 id="page-title">Our students</h1>
            <p className="intro-description">
              Get to know the people shaping our campus community.
            </p>
          </div>
          <div className="directory-total" aria-label={`${students.length} students`}>
            <span className="total-number">{String(students.length).padStart(2, '0')}</span>
            <span className="total-label">students<br />enrolled</span>
          </div>
        </section>

        <StudentList students={students} />
      </main>
      <Footer departmentCount={departments.size} />
    </div>
  )
}

export default App
