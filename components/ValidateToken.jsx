"use client";

import useToken from "@/zustand/useToken";
import { redirect } from "next/navigation";
import React from "react";

export default function ValidateToken({ children }) {
  const { authToken } = useToken();

  if (authToken) {
    redirect("/dashboard");
  }

  return <main>{children}</main>;
}
