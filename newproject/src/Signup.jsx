import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import './Signup.css';

function Signup() {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm();

  const password = watch('password');

  function onSubmit(data) {
    console.log(data);

    alert('Signup Successful!');

    navigate('/login');
  }

  return (
    <div className="signup-container">

      <div className="signup-card">

        {/* Left Side - Signup Form */}

        <div className="signup-form">

          <h1>Create Account</h1>

          <p className="signup-subtitle">
            Please fill in your details to sign up
          </p>

          <form onSubmit={handleSubmit(onSubmit)}>

            {/* Full Name */}

            <div className="signup-input-group">

              <label>Full Name</label>

              <input
                type="text"
                placeholder="Enter your full name"
                {...register('name', {
                  required: 'Full name is required',
                  minLength: {
                    value: 3,
                    message: 'Name must contain at least 3 characters'
                  }
                })}
              />

              {errors.name && (
                <p className="error-message">
                  {errors.name.message}
                </p>
              )}

            </div>

            {/* Email */}

            <div className="signup-input-group">

              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Enter a valid email address'
                  }
                })}
              />

              {errors.email && (
                <p className="error-message">
                  {errors.email.message}
                </p>
              )}

            </div>

            {/* Password */}

            <div className="signup-input-group">

              <label>Password</label>

              <input
                type="password"
                placeholder="Create a password"
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 8,
                    message: 'Password must contain at least 8 characters'
                  }
                })}
              />

              {errors.password && (
                <p className="error-message">
                  {errors.password.message}
                </p>
              )}

            </div>

            {/* Confirm Password */}

            <div className="signup-input-group">

              <label>Confirm Password</label>

              <input
                type="password"
                placeholder="Confirm your password"
                {...register('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: value =>
                    value === password || 'Passwords do not match'
                })}
              />

              {errors.confirmPassword && (
                <p className="error-message">
                  {errors.confirmPassword.message}
                </p>
              )}

            </div>

            {/* Terms */}

            <div className="signup-terms">

              <label>
                <input
                  type="checkbox"
                  {...register('terms', {
                    required: 'Please accept the Terms & Conditions'
                  })}
                />
                I agree to the Terms & Conditions
              </label>

              {errors.terms && (
                <p className="error-message">
                  {errors.terms.message}
                </p>
              )}

            </div>

            <button type="submit" className="signup-btn">
              Create Account
            </button>

          </form>

          <p className="signup-login-text">
            Already have an account?
            <a href="/login"> Login</a>
          </p>

        </div>

        {/* Right Side - Blue Banner */}

        <div className="signup-banner">

          <div className="signup-banner-icon">
            ✦
          </div>

          <h2>Join Our Community!</h2>

          <p>
            Create your account and start your journey
            with us today. Your future starts here!
          </p>

        </div>

      </div>

    </div>
  );
}

export default Signup;