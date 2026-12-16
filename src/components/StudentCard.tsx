interface StudentCardProps {
  name: string
  rollNumber: string
  department: string
  semester: number
  cgpa: number
  photo: string
}

function StudentCard({
  name,
  rollNumber,
  department,
  semester,
  cgpa,
  photo,
}: StudentCardProps) {
  return (
    <article className="student-card">
      <div className="card-topline">
        <span className="student-status">
          <span aria-hidden="true" />
          Enrolled
        </span>
        <span className="card-sparkle" aria-hidden="true">✳</span>
      </div>
      <div className="student-identity">
        <img className="student-photo" src={photo} alt={`Portrait of ${name}`} loading="lazy" />
        <div className="student-heading">
          <h3>{name}</h3>
          <p>{rollNumber}</p>
        </div>
      </div>
      <div className="student-details">
        <div className="detail-row">
          <span className="detail-label">Department</span>
          <span className="department-pill">{department}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Semester</span>
          <span className="detail-value">{String(semester).padStart(2, '0')}</span>
        </div>
      </div>
      <div className="cgpa-section">
        <div className="cgpa-heading">
          <span className="detail-label">Cumulative GPA</span>
          <span className="cgpa-value">{cgpa.toFixed(2)}<span> / 4.00</span></span>
        </div>
        <div
          className="cgpa-track"
          role="meter"
          aria-label={`${name} CGPA`}
          aria-valuemin={0}
          aria-valuemax={4}
          aria-valuenow={cgpa}
        >
          <span style={{ width: `${(cgpa / 4) * 100}%` }} />
        </div>
      </div>
    </article>
  )
}

export default StudentCard
