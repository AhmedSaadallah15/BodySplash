// Validation functions based on requirements

export const validateEmail = (email: string): string | null => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return 'Email is required';
  if (!emailRegex.test(email)) return 'Invalid email format';
  return null;
};

export const validatePassword = (password: string): string | null => {
  if (!password) return 'Password is required';
  if (password.length < 5) return 'Password must be at least 5 characters';
  if (password.length > 20) return 'Password must not exceed 20 characters';
  if (!/\d/.test(password)) return 'Password must contain at least one digit';
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return 'Password must contain at least one special character';
  return null;
};

export const validateStrongPassword = (password: string): string | null => {
  const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/;
  if (!password) return 'Password is required';
  if (!strongPasswordRegex.test(password)) {
    return 'Password must be at least 8 characters with uppercase, lowercase, digit, and special character';
  }
  return null;
};

export const validateName = (name: string): string | null => {
  if (!name) return 'Name is required';
  if (name.length < 3) return 'Name must be at least 3 characters';
  if (name.length > 15) return 'Name must not exceed 15 characters';
  return null;
};

export const validateAge = (age: number | string): string | null => {
  const ageNum = typeof age === 'string' ? parseInt(age) : age;
  if (!age && age !== 0) return 'Age is required';
  if (isNaN(ageNum)) return 'Age must be a number';
  if (ageNum < 10) return 'Age must be at least 10';
  if (ageNum > 65) return 'Age must not exceed 65';
  return null;
};

export const validateEgyptianPhone = (phone: string): string | null => {
  const egyptianPhoneRegex = /^(01[0125])[0-9]{8}$/;
  if (!phone) return 'Phone is required';
  if (!egyptianPhoneRegex.test(phone)) {
    return 'Invalid Egyptian phone number (must start with 010, 011, 012, or 015 and be 11 digits)';
  }
  return null;
};

export const validateResetCode = (code: string): string | null => {
  if (!code) return 'Reset code is required';
  return null;
};

export const validateAddress = (address: string): string | null => {
  if (!address) return 'Address is required';
  if (address.length < 10) return 'Please provide a complete address';
  return null;
};
