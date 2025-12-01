import { Swiper, SwiperSlide } from "swiper/react";
import { Grid, Pagination } from "swiper/modules";
import "./styles.scss";
import { deleteContent } from "@/store/slices/contentSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import TrashIcon from "@/assets/icons/Trash";

export default function ContentSwiper() {
  const dispatch = useAppDispatch();
  const { items, loading, filters } = useAppSelector(
    (state: any) => state.content
  );

  const handleDelete = (id: number) => {
    if (confirm("Delete this content?")) dispatch(deleteContent(id) as any);
  };

  return (
    <Swiper
      modules={[Grid, Pagination]}
      grid={{ rows: 1 }}
      breakpoints={{
        375: {
          spaceBetween: 24,
          slidesPerView: 2,
        },
        768: {
          spaceBetween: 32,
          slidesPerView: 4,
        },
      }}
    >
      {items.map((item) => (
        <SwiperSlide key={item.id}>
          <div
            key={item.id}
            className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden max-w-32 sm:max-w-40 md:max-w-48 lg:max-w-56 xl:max-w-64 border border-ocean-100"
          >
            <div className="aspect-square bg-gradient-to-br from-ocean-100 to-lavender-100">
              {item.thumbnail && (
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="flex flex-col p-4">
              <div className="text-sm font-semibold mb-2 line-clamp-1 text-gray-800">
                {item.title}
              </div>
              <div className="flex justify-between items-center">
                {item.category && (
                  <span className="inline-block px-3 py-1 bg-gradient-to-r from-forest-100 to-forest-200 text-forest-700 text-xs rounded-full w-fit font-medium">
                    {item.category.name}
                  </span>
                )}
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-coral-500 text-sm hover:text-coral-700 transition-colors p-1"
                >
                  <TrashIcon/>
                </button>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
