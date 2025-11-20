"use client";

import useToken from "@/zustand/useToken";
import { redirect } from "next/navigation";

export default function DashboardLayout({ children }) {
  const { authToken } = useToken();

  if (authToken == false) {
    redirect("/login");
  }

  return <section>{children}</section>;
}
