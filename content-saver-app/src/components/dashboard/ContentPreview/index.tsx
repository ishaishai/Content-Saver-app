"use client";
import "./styles.scss";
import { signOut } from "next-auth/react";
import ProfileIcon from "@/assets/icons/Profile";
import TopSearch from "./Search/TopSearch";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { addContent, fetchContents } from "@/store/slices/contentSlice";
import ContentSwiper from "../ContentSwiper";
import Card from "@/components/shared/card";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

export default function ContentPreview(props) {
  const dispatch = useAppDispatch();
  const [showModal, setShowModal] = useState(false);
  const { register, handleSubmit, reset } = useForm();
  const { filters } = useAppSelector((state: any) => state.content);

  const onAddContent = async (data: any) => {
    await dispatch(addContent(data.url) as any);
    setShowModal(false);
    reset();
  };

  const handleFilterChange = (filters: any) => {
    dispatch(fetchContents(filters) as any);
  };

  return (
    <Card>
      <div className="content-container">
        <h1 className="logo bg-gradient-to-r from-ocean-600 to-lavender-600 bg-clip-text text-transparent">Content Saver</h1>
        <div className="header-box">
          <button
            onClick={() => setShowModal(true)}
            className="h-min bg-gradient-to-r from-ocean-500 to-lavender-500 hover:from-ocean-600 hover:to-lavender-600 text-white px-4 py-2 rounded-lg text-md hidden md:flex transition-all shadow-md"
          >
            Add content
          </button>
          <button
            onClick={() => signOut()}
            className="text-ocean-600 hover:text-ocean-800 bg-ocean-100 hover:bg-ocean-200 w-8 h-8 flex items-center justify-center rounded-full self-center transition-colors"
          >
            <ProfileIcon />
          </button>
        </div>
      </div>
      <hr className="w-[95%] mx-auto px-2 mt-3 opacity-50 border-ocean-200" />
      <TopSearch onFilterChange={handleFilterChange} />
      <div className="swiper-container">
        <ContentSwiper />
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-2xl border border-ocean-200">
            <h2 className="text-xl font-bold mb-4 text-ocean-700">Add Content</h2>
            <form onSubmit={handleSubmit(onAddContent)} className="space-y-4">
              <input
                {...register("url")}
                type="url"
                placeholder="https://instagram.com/p/..."
                className="w-full px-4 py-2 border border-ocean-200 rounded-lg focus:ring-ocean-500 focus:border-ocean-500"
                required
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-ocean-300 rounded-lg hover:bg-ocean-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-ocean-500 to-lavender-500 hover:from-ocean-600 hover:to-lavender-600 text-white rounded-lg transition-all"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Card>
  );
}
