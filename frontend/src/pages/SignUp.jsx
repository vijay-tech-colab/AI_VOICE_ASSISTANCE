import React, { useContext, useState } from 'react';
import bg from "../assets/authBg.png";
import { IoEye, IoEyeOff } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import { userDataContext } from '../context/UserContext';
import axios from "axios";

function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const { serverUrl, setUserData } = useContext(userDataContext);
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const handleSignUp = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        { name, email, password },
        { withCredentials: true }
      );
      setUserData(result.data);
      setLoading(false);
      navigate("/customize");
    } catch (error) {
      console.log(error);
      setUserData(null);
      setLoading(false);
      setErr(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div
      className='w-full h-screen flex justify-center items-center bg-cover bg-center'
      style={{ backgroundImage: `url(${bg})` }}
    >
      <form
        className='w-[90%] max-w-md bg-[#00000070] backdrop-blur-md p-8 rounded-2xl shadow-xl flex flex-col gap-6'
        onSubmit={handleSignUp}
      >
        <h1 className='text-3xl font-bold text-white text-center'>
          Register to <span className='text-blue-400'>Virtual Assistant</span>
        </h1>

        {/* Name Input */}
        <input
          type="text"
          placeholder='Enter your Name'
          className='w-full h-14 px-5 rounded-full border-2 border-white bg-transparent text-white placeholder-gray-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none transition'
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Email Input */}
        <input
          type="email"
          placeholder='Email'
          className='w-full h-14 px-5 rounded-full border-2 border-white bg-transparent text-white placeholder-gray-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none transition'
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password Input */}
        <div className='relative w-full h-14'>
          <input
            type={showPassword ? "text" : "password"}
            placeholder='Password'
            className='w-full h-full px-5 rounded-full border-2 border-white bg-transparent text-white placeholder-gray-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none transition'
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {showPassword
            ? <IoEyeOff className='absolute right-4 top-4 text-white cursor-pointer' size={24} onClick={() => setShowPassword(false)} />
            : <IoEye className='absolute right-4 top-4 text-white cursor-pointer' size={24} onClick={() => setShowPassword(true)} />
          }
        </div>

        {/* Error Message */}
        {err && <p className='text-red-500 text-center text-sm'>{err}</p>}

        {/* Sign Up Button */}
        <button
          className='w-full h-14 bg-blue-400 text-white font-semibold rounded-full hover:bg-blue-500 transition disabled:opacity-50 disabled:cursor-not-allowed'
          disabled={loading}
        >
          {loading ? "Signing Up..." : "Sign Up"}
        </button>

        {/* Navigation to Sign In */}
        <p className='text-center text-white text-sm'>
          Already have an account? 
          <span className='text-blue-400 cursor-pointer ml-1' onClick={() => navigate("/signin")}>Sign In</span>
        </p>
      </form>
    </div>
  );
}

export default SignUp;
