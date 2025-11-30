"use client";
import "./styles.scss";
import Card from "../../shared/Card";
import { signOut } from "next-auth/react";
import ProfileIcon from "@/assets/icons/Profile";
import TopSearch from "./Search/TopSearch";

export default function ContentPreview(props) {
  return (
    <Card>
      <div className="content-container">
        <h1 className="logo">Content Saver</h1>
        <div className="header-box">
          <button
            // onClick={() => setShowModal(true)}
            className="h-min bg-blue-400 text-white px-2 py-2 rounded-lg text-md hidden md:flex"
          >
            Add content
          </button>
          <button
            onClick={() => signOut()}
            className="text-gray-600 hover:text-gray-900 bg-gray-100 w-8 h-8 flex items-center justify-center rounded-full self-center"
          >
            <ProfileIcon />
          </button>
        </div>
      </div>
      <hr className="w-[95%] mx-auto px-2 mt-3 opacity-50" />
      <TopSearch />
    </Card>
  );
}
