import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container">
      <section className="hero animate-fade-in">
        <h1>Unlock Your Potential</h1>
        <p>Join Nexus Learning to access world-class courses, upgrade your skills, and connect with expert instructors. Start your journey today.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Link to="/courses" className="btn btn-primary">Browse Catalog</Link>
          <Link to="/register" className="btn btn-secondary">Join Now</Link>
        </div>
      </section>
      
      <section className="grid grid-cols-1 md:grid-cols-3 delay-100 animate-fade-in" style={{ marginTop: '2rem' }}>
        <div className="card glass text-center">
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🚀</h2>
          <h3>Modern Tech Stack</h3>
          <p>Learn the latest tools and frameworks used by top companies.</p>
        </div>
        <div className="card glass text-center">
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>👨‍🏫</h2>
          <h3>Expert Instructors</h3>
          <p>Get guided by industry professionals with years of experience.</p>
        </div>
        <div className="card glass text-center">
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🏆</h2>
          <h3>Certification</h3>
          <p>Earn certificates upon completion to showcase your skills.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
