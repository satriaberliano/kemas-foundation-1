import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between p-2 border-b border-slate-600/20">
      <h1 className="font-bold text-lg">Kemas Foundation</h1>
      <div className="space-x-2">
        <Link href={"/"}>Produk</Link>
        <Link href={"/login"}>Login</Link>
      </div>
    </div>
  );
};

export default Navbar;
