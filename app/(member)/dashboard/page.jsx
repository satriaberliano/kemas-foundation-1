"use client";

import useToken from "@/zustand/useToken";
import { redirect } from "next/navigation";
import React from "react";

const DashboardPage = () => {
  const { authToken, setToken, removeToken } = useToken();

  const logoutHandler = () => {
    removeToken();
  };

  console.log("Dashboard", authToken);

  return (
    <div className="h-screen space-y-3">
      <div className="flex items-center justify-between bg-blue-500 p-1">
        <h1 className="font-bold p-2 text-white">Dashboard</h1>
        <button
          onClick={logoutHandler}
          className="cursor-pointer border bg-red-600 text-white py-1 px-2 rounded-sm text-sm font-medium"
        >
          Logout
        </button>
      </div>
      <h2 className="font-semibold">Welcome to DashboardPage</h2>
    </div>
  );
};

export default DashboardPage;
