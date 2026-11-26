import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

function Login() {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  function onSubmit(data) {
    console.log(data);

    alert('Login Successful!');

    navigate('/');
  }

  return (
    <div className="login-container">

      <div className="login-card">

        {/* Left Side - Login Form */}

        <div className="login-form">

          <h1>Welcome Back!</h1>

          <p className="login-subtitle">
            Please login to your account
          </p>

          <form onSubmit={handleSubmit(onSubmit)}>

            {/* Email */}

            <div className="login-input-group">

              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Please enter a valid email address'
                  }
                })}
              />

              {errors.email && (
                <p className="login-error">
                  {errors.email.message}
                </p>
              )}

            </div>

            {/* Password */}

            <div className="login-input-group">

              <label>Password</label>

              <input
                type="password"
                placeholder="Enter your password"
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 8,
                    message: 'Password must be at least 8 characters'
                  }
                })}
              />

              {errors.password && (
                <p className="login-error">
                  {errors.password.message}
                </p>
              )}

            </div>

            {/* Remember Me */}

            <div className="login-options">

              <label className="remember-label">
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#forgot-password">
                Forgot Password?
              </a>

            </div>

            {/* Login Button */}

            <button type="submit" className="login-btn">
              Login
            </button>

          </form>

          {/* Signup Link */}

          <p className="login-signup-text">
            Don't have an account?
            <Link to="/"> Sign Up</Link>
          </p>

        </div>

        {/* Right Side - Blue Banner */}

        <div className="login-banner">

          <div className="login-banner-icon">
            ✦
          </div>

          <h2>Welcome Back!</h2>

          <p>
            Login to access your account and continue
            your journey with us.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;