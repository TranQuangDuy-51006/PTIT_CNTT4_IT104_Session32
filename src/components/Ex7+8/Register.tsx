// import React from 'react'

import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [form, setForm] = useState({ email: "", password: "" });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };
  const handleSubmit = () => {
    dispatch({ type: "success", payload: form });
    navigate("/login");
  };
  return (
    <div>
      <h1>Đăng ký</h1>
      <input
        type="text"
        placeholder="Nhập email..."
        name="email"
        onChange={handleChange}
      />
      <br />
      <input
        type="text"
        placeholder="Nhập mật khẩu..."
        name="password"
        onChange={handleChange}
      />
      <br />
      <button onClick={handleSubmit}>Đăng ký</button>
    </div>
  );
}
