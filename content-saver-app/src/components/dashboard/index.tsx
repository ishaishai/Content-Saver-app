"use client";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { signOut } from "next-auth/react";
import {
  fetchContents,
  addContent,
  deleteContent,
  setFilter,
} from "@/store/slices/contentSlice";
import { useForm } from "react-hook-form";
import Card from "../shared/Card";
import ContentPreview from "./ContentPreview";
import TopSearch from "./ContentPreview/Search/TopSearch";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { items, loading, filters } = useSelector(
    (state: any) => state.content
  );
  const [showModal, setShowModal] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    dispatch(fetchContents(filters) as any);
  }, [filters, dispatch]);

  const onAddContent = async (data: any) => {
    await dispatch(addContent(data.url) as any);
    setShowModal(false);
    reset();
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this content?")) dispatch(deleteContent(id) as any);
  };

  const categories = [
    "all",
    "fitness",
    "recipes",
    "restaurants",
    "travel",
    "style",
  ];

  return (
    <div className="col-span-full mt-5 gap-y-5">
      <ContentPreview />
    </div>

    //   <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
    //     {/* Search - Responsive */}
    //     <input
    //       type="text"
    //       placeholder="Search..."
    //       className="w-full mb-4 px-4 py-2 border rounded-lg"
    //       onChange={(e) => dispatch(setFilter({ search: e.target.value }))}
    //     />

    //     {/* Categories - Horizontal scroll on mobile */}
    //     <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
    //       {categories.map(cat => (
    //         <button
    //           key={cat}
    //           onClick={() => dispatch(setFilter({ category: cat }))}
    //           className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm sm:text-base ${
    //             filters.category === cat ? 'bg-primary text-white' : 'bg-white'
    //           }`}
    //         >
    //           {cat.charAt(0).toUpperCase() + cat.slice(1)}
    //         </button>
    //       ))}
    //     </div>

    //     {/* Grid - Responsive columns */}
    //     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
    //       {items.map((item: any) => (
    //         <div key={item.id} className="bg-white rounded-lg shadow overflow-hidden">
    //           <div className="aspect-square bg-gray-200">
    //             {item.thumbnail && (
    //               <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
    //             )}
    //           </div>
    //           <div className="flex flex-col p-4">
    //             <h3 className="font-semibold mb-2 line-clamp-2">{item.title}</h3>
    //             <div className="flex justify-between">
    //               {item.category && (
    //                 <span className="inline-block px-3 py-1 bg-gray-100 text-xs rounded-full mb-2 w-fit">
    //                   {item.category.name}
    //                 </span>
    //               )}
    //               <button
    //                 onClick={() => handleDelete(item.id)}
    //                 className="text-red-500 text-sm hover:text-red-300"
    //               >
    //                 Delete
    //               </button>
    //             </div>
    //           </div>
    //         </div>
    //       ))}
    //     </div>

    //     {loading && <p className="text-center mt-8">Loading...</p>}
    //     {!loading && items.length === 0 && (
    //       <p className="text-center mt-8 text-gray-500">No content yet. Add some!</p>
    //     )}
    //   </main>

    //   {/* Modal - Responsive */}
    //   {showModal && (
    //     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
    //       <div className="bg-white rounded-lg p-6 w-full max-w-md">
    //         <h2 className="text-xl font-bold mb-4">Add Content</h2>
    //         <form onSubmit={handleSubmit(onAddContent)} className="space-y-4">
    //           <input
    //             {...register('url')}
    //             type="url"
    //             placeholder="https://instagram.com/p/..."
    //             className="w-full px-4 py-2 border rounded-lg"
    //             required
    //           />
    //           <div className="flex gap-2">
    //             <button
    //               type="button"
    //               onClick={() => setShowModal(false)}
    //               className="flex-1 px-4 py-2 border rounded-lg"
    //             >
    //               Cancel
    //             </button>
    //             <button type="submit" className="flex-1 px-4 py-2 bg-primary text-white rounded-lg">
    //               Save
    //             </button>
    //           </div>
    //         </form>
    //       </div>
    //     </div>
    //   )}
    // </div>
  );
}
