import { useEffect, useState, useContext } from 'react';
import api from '../api';
import CourseCard from '../components/CourseCard';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrollingId, setEnrollingId] = useState(null);
  const { user, updateEnrolledCourses } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get('/courses');
        setCourses(res.data);
      } catch (err) {
        console.error('Failed to fetch courses', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const handleEnroll = async (courseId) => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setEnrollingId(courseId);
      const res = await api.post(`/courses/enroll/${courseId}`);
      updateEnrolledCourses(courseId);
      
      // Update local course count
      setCourses(courses.map(course => 
        course._id === courseId 
          ? { ...course, enrolledCount: course.enrolledCount + 1 } 
          : course
      ));
      
      alert('Successfully enrolled!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to enroll');
    } finally {
      setEnrollingId(null);
    }
  };

  const seedCourses = async () => {
    try {
      await api.post('/courses/seed');
      const res = await api.get('/courses');
      setCourses(res.data);
      alert('Courses seeded successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to seed courses');
    }
  }

  if (loading) return <div className="container mt-8 text-center">Loading...</div>;

  return (
    <div className="container mt-8 animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Course Catalog</h2>
        {courses.length === 0 && (
           <button onClick={seedCourses} className="btn btn-secondary">Seed Demo Courses</button>
        )}
      </div>
      
      {courses.length === 0 ? (
        <div className="card glass text-center">
          <p>No courses available right now.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {courses.map(course => {
            const isEnrolled = user?.enrolledCourses?.some(c => c._id === course._id);
            return (
              <CourseCard 
                key={course._id} 
                course={course} 
                onEnroll={handleEnroll} 
                isEnrolled={isEnrolled}
                loading={enrollingId === course._id}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Courses;
