"use client";
import "./styles.scss";
import { signOut } from "next-auth/react";
import ProfileIcon from "@/assets/icons/Profile";
import TopSearch from "./Search/TopSearch";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { addContent, fetchContents } from "@/store/slices/contentSlice";
import { useDispatch, useSelector } from "react-redux";
import ContentSwiper from "../ContentSwiper";
import Card from "@/components/shared/card";

export default function ContentPreview(props) {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);
  const { register, handleSubmit, reset } = useForm();
  const { filters } = useSelector((state: any) => state.content);
  console.log("🚀 ~ ContentPreview ~ filters:", filters)

  const onAddContent = async (data: any) => {
    await dispatch(addContent(data.url) as any);
    setShowModal(false);
    reset();
  };

  useEffect(() => {
    dispatch(fetchContents(filters) as any);
  }, [filters, dispatch]);

  return (
    <Card>
      <div className="content-container">
        <h1 className="logo">Content Saver</h1>
        <div className="header-box">
          <button
            onClick={() => setShowModal(true)}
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
      <div className="swiper-container">
        <ContentSwiper />
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add Content</h2>
            <form onSubmit={handleSubmit(onAddContent)} className="space-y-4">
              <input
                {...register("url")}
                type="url"
                placeholder="https://instagram.com/p/..."
                className="w-full px-4 py-2 border rounded-lg"
                required
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-primary text-white rounded-lg"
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
