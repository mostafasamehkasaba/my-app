"use client";
import Link from 'next/link';
import React from 'react'
import { AiFillBank } from "react-icons/ai";
import{motion} from 'framer-motion'
import './login.css'
const page = () => {
  return (
    <div className="login_container">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5,  }}
        className="form-login"
      >
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 ,delay: 0.5, ease: "easeInOut" }}
          className="content-login"
        >
          <div className="title">
            <AiFillBank />
            SmartHome
          </div>
          <h2>Login</h2>
          <p>Access your smart home solutions</p>
          <div className="inputs">
            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Password" />
          </div>
          <div className="section-four">
            <div className="remember_me">
              <input type="radio" name="remember" id="remember" />
              <label htmlFor="remember">Remember me</label>
            </div>
            <div className="forget">
              <a href="#">Forgot Password?</a>
            </div>
          </div>
          <button className="login_btn">Login</button>
          <p className="dont-have-account">
            Don't have an account? <Link href="/register">Sign Up</Link>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default page
