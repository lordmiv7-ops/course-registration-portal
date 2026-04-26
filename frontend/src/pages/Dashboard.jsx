import { useEffect, useState, useContext } from 'react';
import api from '../api';
import CourseCard from '../components/CourseCard';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchMyCourses = async () => {
      try {
        const res = await api.get('/courses/mycourses');
        setCourses(res.data);
      } catch (err) {
        console.error('Failed to fetch enrolled courses', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMyCourses();
  }, []);

  if (loading) return <div className="container mt-8 text-center">Loading...</div>;

  return (
    <div className="container mt-8 animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Welcome back, <span style={{ color: 'var(--primary-color)' }}>{user?.name}</span></h2>
        <Link to="/courses" className="btn btn-primary">Browse More Courses</Link>
      </div>
      
      <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>Your Enrolled Courses</h3>
      
      {courses.length === 0 ? (
        <div className="card glass text-center" style={{ padding: '3rem' }}>
          <p style={{ marginBottom: '1rem' }}>You haven't enrolled in any courses yet.</p>
          <Link to="/courses" className="btn btn-primary">Explore Catalog</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {courses.map(course => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
