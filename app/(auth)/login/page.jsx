"use client";

import useToken from "@/zustand/useToken";
import { redirect, useRouter } from "next/navigation";
import { useState } from "react";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  // const [authToken, setAuthToken] = useState("");
  const router = useRouter();

  const { authToken, setToken } = useToken();

  const loginHandler = (e) => {
    e.preventDefault();
    setToken();
    // redirect("/dashboard");
  };

  console.log("Login", authToken);

  return (
    <div className="px-6 py-4 flex items-center justify-center flex-col space-y-10">
      <h1 className="font-semibold text-xl">Login Page</h1>
      <form onSubmit={loginHandler} className="space-y-4">
        <div className="flex flex-col space-y-2">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            placeholder="Please write your username"
            id="username"
            onChange={(e) => setUsername(e.target.value)}
            className="placeholder:text-sm border border-black/20 rounded-sm py-1 px-2"
          />
        </div>
        <div className="flex flex-col space-y-2">
          <label htmlFor="password">Password</label>
          <input
            type="text"
            placeholder="Please write your password"
            id="password"
            onChange={(e) => setPassword(e.target.value)}
            className="placeholder:text-sm border border-black/20 rounded-sm py-1 px-2"
          />
          <button
            type="submit"
            className="cursor-pointer border bg-blue-600 text-white py-1 rounded-sm text-sm font-medium"
          >
            Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
