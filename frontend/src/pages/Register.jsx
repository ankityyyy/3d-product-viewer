
import React, { useState } from "react";
import { FaEye } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { signup } from "../redux/authSlice";

function Signup() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { error, loading, successMessage } = useSelector(
    (state) => state.auth
  );

  const [show, setShow] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(signup(formData)).unwrap();

      setFormData({
        name: "",
        email: "",
        password: "",
      });

      navigate("/login");
    } catch (err) {
      console.error("Signup failed:", err);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-l from-[#141414] to-[#0c2025] text-white flex flex-col items-center">

      {/* Header */}
      <div
        className="w-full h-[80px] flex items-center px-[30px] cursor-pointer"
        onClick={() => navigate("/")}
      >
        <h1 className="text-[22px] font-semibold">3D Product Viewer</h1>
      </div>

      {/* Title */}
      <div className="w-full h-[100px] flex items-center justify-center">
        <span className="text-[25px] font-semibold">
          Registration Page
        </span>
      </div>

      {/* Form Container */}
      <div className="max-w-[600px] w-[90%] bg-[#00000025] border border-[#96969635] backdrop-blur-2xl rounded-lg shadow-lg flex items-center justify-center">

        <form
          className="w-[90%] py-[25px] flex flex-col gap-[20px]"
          onSubmit={handleSubmit}
        >

          {/* Inputs */}
          <div className="flex flex-col gap-[15px]">

            <input
              type="text"
              placeholder="Username"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full h-[50px] border border-[#96969635] rounded-lg bg-transparent px-[20px] outline-none"
            />

            <input
              type="email"
              placeholder="Email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full h-[50px] border border-[#96969635] rounded-lg bg-transparent px-[20px] outline-none"
            />

            {/* Password */}
            <div className="relative">
              <input
                type={show ? "text" : "password"}
                placeholder="Password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full h-[50px] border border-[#96969635] rounded-lg bg-transparent px-[20px] pr-[45px] outline-none"
              />

              {show ? (
                <FaEye
                  className="absolute right-[15px] top-[17px] cursor-pointer"
                  onClick={() => setShow(false)}
                />
              ) : (
                <IoEyeOutline
                  className="absolute right-[15px] top-[17px] cursor-pointer"
                  onClick={() => setShow(true)}
                />
              )}
            </div>

          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full h-[50px] bg-[#6060f5] rounded-lg font-semibold mt-[5px] disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

          {/* Error */}
          {error && (
            <p className="text-red-400 text-sm text-center">
              {error}
            </p>
          )}

          {/* Success */}
          {successMessage && (
            <p className="text-green-400 text-sm text-center">
              {successMessage}
            </p>
          )}

          {/* Login Link */}
          <p className="flex gap-[10px] justify-center">
            Already have an account?
            <span
              className="text-[#7777ff] cursor-pointer"
              onClick={() => navigate("/login")}
            >
              Login
            </span>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Signup;
