"use client";
import { useState } from "react";
import Image from "next/image";
import "./register.css";
import React from "react";
import { AiFillBank } from "react-icons/ai";
import { IoPerson } from "react-icons/io5";
import { motion } from "framer-motion";
const page = () => {
   const [formData, setFormData] = useState({
    fullName : "",
     username: "",
     email: "",
     password: "",
   });
  return (
    <div className="container w-full h-full">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="form-container "
      >
        <div className="content">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
            className="left-image "
          >
            <Image
              src="/images/smartHome.jpg"
              width={350}
              height={450}
              alt="login image"
              className="object-cover opacity-55  rounded-2xl "
            />
            <h3 className=" smart_home   ">
              <AiFillBank className="size-10" />
              SmartHome
            </h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
            className="right-form "
          >
            <div className="title">
              <h2>Sign up</h2>
              <p>join our smart home community</p>
            </div>
            <div className="inputs">
              <input
                type="text"
                
                placeholder=" Full Name"
                className="border-1 text-white "
              />
              <input type="email" placeholder="Email" />
              <input type="text" placeholder="Username" />
              <input type="password" placeholder="Password" />
            </div>
            <div className="condation">
              <input type="checkbox" name="terms" id="terms" />
              <label htmlFor="terms" className="text-white">
                I agree to the terms and conditions
              </label>
            </div>
            <button className="size-lg">Create Account</button>
            <p className="text-white  text-center">
              Already have an account?{" "}
              <a href="/login" className="text-blue-500">
                Log in
              </a>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default page;
