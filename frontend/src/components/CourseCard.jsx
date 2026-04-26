const CourseCard = ({ course, onEnroll, isEnrolled, loading }) => {
  return (
    <div className="card glass animate-fade-in">
      <img 
        src={course.imageUrl} 
        alt={course.title} 
        style={{ width: '100%', borderRadius: '8px', marginBottom: '1rem', height: '180px', objectFit: 'cover' }}
      />
      <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{course.title}</h3>
      <p style={{ fontSize: '0.875rem', marginBottom: '1rem' }}>{course.description}</p>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
        <span>👨‍🏫 {course.instructor}</span>
        <span>👥 {course.enrolledCount} / {course.capacity}</span>
      </div>
      
      {onEnroll && (
        <button 
          className="btn btn-primary" 
          style={{ width: '100%' }}
          onClick={() => onEnroll(course._id)}
          disabled={isEnrolled || course.enrolledCount >= course.capacity || loading}
        >
          {isEnrolled ? 'Enrolled' : (course.enrolledCount >= course.capacity ? 'Full' : (loading ? 'Enrolling...' : 'Enroll Now'))}
        </button>
      )}
    </div>
  );
};

export default CourseCard;
