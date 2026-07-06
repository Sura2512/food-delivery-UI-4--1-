import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Form to allow users to reset their password
export default function ForgotPassword() {
  const [identifier, setIdentifier] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { resetPassword } = useAuth();

  const validate = () => {
    const errs = {};
    if (!identifier) {
      errs.identifier = 'Email or mobile is required';
    } else if (
      !/^[\w-.]+@[\w-]+\.[a-z]{2,}$/i.test(identifier) &&
      !/^\d{10}$/.test(identifier)
    ) {
      errs.identifier = 'Enter valid email or 10-digit mobile';
    }
    if (!newPassword) errs.newPassword = 'New password is required';
    if (newPassword && newPassword !== confirm) {
      errs.confirm = 'Passwords do not match';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (validate()) {
      const res = resetPassword(identifier, newPassword);
      if (res.success) {
        alert('Password updated successfully');
        navigate('/login');
      } else {
        setErrors({ form: res.message });
      }
    }
  };

  return (
    <div className="form-page">
      <h2>Reset Password</h2>
      <form onSubmit={submit} noValidate>
        {errors.form && <div className="error">{errors.form}</div>}
        <div className="form-group">
          <label>Email or mobile</label>
          <input
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
          />
          {errors.identifier && <span className="error">{errors.identifier}</span>}
        </div>
        <div className="form-group">
          <label>New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          {errors.newPassword && <span className="error">{errors.newPassword}</span>}
        </div>
        <div className="form-group">
          <label>Confirm Password</label>
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
          {errors.confirm && <span className="error">{errors.confirm}</span>}
        </div>
        <button type="submit">Update Password</button>
      </form>
      <p>
        Remembered your password? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}