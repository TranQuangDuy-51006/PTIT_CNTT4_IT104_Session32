// import React from "react";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Login() {
  const information = useSelector((data: any) => data.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const handleSubmit = () => {
    if (email && password) {
      dispatch({ type: "success", payload: { email, password } });
    }
  };
  useEffect(() => {
    setEmail(information.email);
    setPassword(information.password);
  }, [information]);
  return (
    <div>
      <h1>Đăng Nhập</h1>
      <input
        type="text"
        value={email}
        placeholder="Nhập email..."
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <input
        type="text"
        value={password}
        placeholder="Nhập mật khẩu..."
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <button onClick={handleSubmit}>Đăng Nhập</button>
    </div>
  );
}
