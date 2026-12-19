const validateRegistration = (data) => {
  const errors = {};
  const { firstName, lastName, age, gender, phone, email, password } = data;

  // First name
  if (!firstName || !firstName.trim()) {
    errors.firstName = 'First name is required';
  }

  // Last name
  if (!lastName || !lastName.trim()) {
    errors.lastName = 'Last name is required';
  }

  // Age
  const ageNum = Number(age);
  if (age === undefined || age === '' || age === null) {
    errors.age = 'Age is required';
  } else if (!Number.isInteger(ageNum) || ageNum < 18 || ageNum > 65) {
    errors.age = 'Age must be a whole number between 18 and 65';
  }

  // Gender
  if (!['Male', 'Female', 'Other'].includes(gender)) {
    errors.gender = 'Gender must be Male, Female, or Other';
  }

  // Phone (10 digits, optional +91 prefix)
  const phoneRegex = /^(\+91)?[6-9]\d{9}$/;
  if (!phone || !phone.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!phoneRegex.test(phone.trim())) {
    errors.phone = 'Enter a valid 10-digit phone number';
  }

  // Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !email.trim()) {
    errors.email = 'Email is required';
  } else if (!emailRegex.test(email.trim())) {
    errors.email = 'Enter a valid email address';
  }

  // Password
  if (!password) {
    errors.password = 'Password is required';
  } else if (password.length < 8) {
    errors.password = 'Password must be at least 8 characters';
  }

  return errors;
};

const validateLogin = (data) => {
  const errors = {};
  const { email, password } = data;

  if (!email || !email.trim()) {
    errors.email = 'Email is required';
  }
  if (!password) {
    errors.password = 'Password is required';
  }

  return errors;
};

module.exports = { validateRegistration, validateLogin };
