// components/navbar.tsx
"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const Navbar: React.FC = () => {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userEmail");
    router.push("/login");
  };

  return (
    <header className="navbar">
      <div className="cont-nav">
        <div className="bar">
          <Image
            src="/filscap.jpg"
            alt="FILSCAP Logo"
            width={50}
            height={50}
          />
          <div className="directory">Member Directory</div>
        </div>
          <button
            type="button"
            onClick={handleLogout}
            className="logout-btn bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
          >
            Logout
          </button>
      </div>
    </header>
  );
};

export default Navbar;
