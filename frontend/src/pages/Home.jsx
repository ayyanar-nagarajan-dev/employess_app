import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const Home = () => {
  const [employee, setEmployee] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login', { replace: true });
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/employees/profile');
        setEmployee(res.data);
      } catch (err) {
        const status = err.response?.status;
        if (status === 401 || status === 404) {
          // Token missing, expired, invalid, or employee no longer exists
          localStorage.removeItem('token');
          navigate('/login', { replace: true });
        } else {
          setError('Could not load your details. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  if (loading) {
    return <div className="loading-text">Loading...</div>;
  }

  return (
    <div className="profile-container">
      <div className="navbar">
        <h1>Employee Portal</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="profile-content">
        {error && <div className="alert-error">{error}</div>}

        {employee && (
          <div className="profile-card">
            <div className="profile-header">
              <div className="avatar">
                {employee.firstName[0]}
                {employee.lastName[0]}
              </div>
              <h2>
                {employee.firstName} {employee.lastName}
              </h2>
              <p>{employee.email}</p>
            </div>

            <div className="profile-details">
              <div className="detail-row">
                <span className="detail-label">First Name</span>
                <span className="detail-value">{employee.firstName}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Last Name</span>
                <span className="detail-value">{employee.lastName}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Age</span>
                <span className="detail-value">{employee.age}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Gender</span>
                <span className="detail-value">{employee.gender}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Phone Number</span>
                <span className="detail-value">{employee.phone}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Email</span>
                <span className="detail-value">{employee.email}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;