import React from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
    const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    
    if (!email || !password || !confirmPassword) {
      setError('Please fill out all fields.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    
    setIsLoading(true);

    try {                        
      alert('Registration Successful! (Simulated)');
      onSwitchPage(); 
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-800 py-12 px-4 sm:px-6 lg:px-8 text-white">


        <form 
      className="bg-gray-800 p-8 md:p-10 rounded-xl shadow-2xl w-full max-w-sm" 
      onSubmit={handleSubmit}
      >
      <h2 className="text-3xl font-bold text-center text-gray-100 mb-8">
        Register
      </h2>
      
      {error && (
        <div className="p-3 mb-4 text-center text-sm text-red-200 bg-red-900 bg-opacity-50 border border-red-700 rounded-md">
          {error}
        </div>
      )}

      <div className="mb-5">
        <label 
          htmlFor="reg-email" 
          className="block mb-2 text-sm font-semibold text-gray-300"
          >
          Email
        </label>
        <input
          type="email"
          id="reg-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="w-full px-4 py-3 text-base text-gray-100 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
      </div>

      <div className="mb-5">
        <label 
          htmlFor="reg-password" 
          className="block mb-2 text-sm font-semibold text-gray-300"
          >
          Password
        </label>
        <input
          type="password"
          id="reg-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Create a password"
          className="w-full px-4 py-3 text-base text-gray-100 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
      </div>
      
      <div className="mb-8">
        <label 
          htmlFor="reg-confirm-password" 
          className="block mb-2 text-sm font-semibold text-gray-300"
          >
          Confirm Password
        </label>
        <input
          type="password"
          id="reg-confirm-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirm your password"
          className="w-full px-4 py-3 text-base text-gray-100 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <button 
        type="submit" 
        className="w-full py-3 font-semibold text-white bg-blue-600 rounded-md transition-colors duration-300 ease-in-out hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 disabled:bg-gray-500 disabled:cursor-not-allowed"
        disabled={isLoading}
        >
        {isLoading ? 'Registering...' : 'Create Account'}
      </button>
      
      <p className="text-sm text-center text-gray-400 mt-6">
        Already have an account?{' '}
        <Link to="/login">
        <button 
          type="button"
          className="font-medium text-blue-500 hover:text-blue-400 focus:outline-none"
          >
          Login
        </button>
          </Link>
      </p>

    </form>
  </div>
    );
}

export default Register;
