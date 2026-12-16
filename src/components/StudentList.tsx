import { useMemo, useState } from 'react'
import StudentCard from './StudentCard'
import type { Student } from '../types'

interface StudentListProps {
  students: Student[]
}

function StudentList({ students }: StudentListProps) {
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc')
  const sortedStudents = useMemo(
    () =>
      [...students].sort((first, second) =>
        sortOrder === 'asc' ? first.cgpa - second.cgpa : second.cgpa - first.cgpa,
      ),
    [students, sortOrder],
  )

  return (
    <section className="directory" aria-labelledby="directory-heading">
      <div className="directory-toolbar">
        <div>
          <h2 id="directory-heading">Student directory</h2>
          <p className="directory-subtitle">A little brilliance goes a long way.</p>
        </div>
        <label className="sort-control">
          <span className="sort-label">Sort by CGPA</span>
          <span className="select-wrap">
            <select
              aria-label="Sort students by CGPA"
              value={sortOrder}
              onChange={(event) =>
                setSortOrder(event.currentTarget.value === 'asc' ? 'asc' : 'desc')
              }
            >
              <option value="desc">Highest first</option>
              <option value="asc">Lowest first</option>
            </select>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="m4 6 4 4 4-4" />
            </svg>
          </span>
        </label>
      </div>

      <div className="student-grid">
        {sortedStudents.map((student) => (
          <StudentCard key={student.rollNumber} {...student} />
        ))}
      </div>
    </section>
  )
}

export default StudentList
