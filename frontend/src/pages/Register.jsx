import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

const initialForm = {
  firstName: '',
  lastName: '',
  age: '',
  gender: '',
  phone: '',
  email: '',
  password: '',
};

const validate = (values) => {
  const errors = {};

  if (!values.firstName.trim()) errors.firstName = 'First name is required';
  if (!values.lastName.trim()) errors.lastName = 'Last name is required';

  const age = Number(values.age);
  if (values.age === '') {
    errors.age = 'Age is required';
  } else if (!Number.isInteger(age) || age < 18 || age > 65) {
    errors.age = 'Age must be a whole number between 18 and 65';
  }

  if (!values.gender) errors.gender = 'Please select a gender';

  if (!values.phone.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!/^(\+91)?[6-9]\d{9}$/.test(values.phone.trim())) {
    errors.phone = 'Enter a valid 10-digit phone number';
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address';
  }

  if (!values.password) {
    errors.password = 'Password is required';
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters';
  }

  return errors;
};

const Register = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    // Clear the error of the field being edited
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      await api.post('/auth/register', form);
      navigate('/login', {
        state: { message: 'Registration successful. Please log in.' },
      });
    } catch (err) {
      const data = err.response?.data;
      if (data?.errors) {
        setErrors(data.errors); // e.g. "This email is already registered"
      } else {
        setServerError(data?.message || 'Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Employee Registration</h2>

        {serverError && <div className="alert-error">{serverError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className={`form-group ${errors.firstName ? 'has-error' : ''}`}>
              <label>First Name</label>
              <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
              />
              {errors.firstName && <div className="error-text">{errors.firstName}</div>}
            </div>

            <div className={`form-group ${errors.lastName ? 'has-error' : ''}`}>
              <label>Last Name</label>
              <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
              />
              {errors.lastName && <div className="error-text">{errors.lastName}</div>}
            </div>
          </div>

          <div className="form-row">
            <div className={`form-group ${errors.age ? 'has-error' : ''}`}>
              <label>Age</label>
              <input
                type="number"
                name="age"
                value={form.age}
                onChange={handleChange}
              />
              {errors.age && <div className="error-text">{errors.age}</div>}
            </div>

            <div className={`form-group ${errors.gender ? 'has-error' : ''}`}>
              <label>Gender</label>
              <select name="gender" value={form.gender} onChange={handleChange}>
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              {errors.gender && <div className="error-text">{errors.gender}</div>}
            </div>
          </div>

          <div className={`form-group ${errors.phone ? 'has-error' : ''}`}>
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
            />
            {errors.phone && <div className="error-text">{errors.phone}</div>}
          </div>

          <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <div className="error-text">{errors.email}</div>}
          </div>

          <div className={`form-group ${errors.password ? 'has-error' : ''}`}>
  <label>Password</label>
  <div style={{ position: 'relative' }}>
    <input
      type={showPassword ? 'text' : 'password'}
      name="password"
      value={form.password}
      onChange={handleChange}
      style={{ paddingRight: '60px' }}
    />
    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      style={{
        position: 'absolute',
        right: '8px',
        top: '50%',
        transform: 'translateY(-50%)',
        background: 'none',
        border: 'none',
        color: '#4f46e5',
        cursor: 'pointer',
        fontSize: '13px',
      }}
    >
      {showPassword ? 'Hide' : 'Show'}
    </button>
  </div>
  {errors.password && <div className="error-text">{errors.password}</div>}
</div>

          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <div className="auth-link">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;