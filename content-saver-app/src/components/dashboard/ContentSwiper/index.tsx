import { Swiper, SwiperSlide } from "swiper/react";
import { Grid, Pagination } from "swiper/modules";
import "./styles.scss";
import { useDispatch, useSelector } from "react-redux";
import { deleteContent } from "@/store/slices/contentSlice";

export default function ContentSwiper() {
  const dispatch = useDispatch();
  const { items, loading, filters } = useSelector(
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
      onSlideChange={() => console.log("slide change")}
      onSwiper={(swiper) => console.log(swiper)}
    >
      {items.map((item) => (
        <SwiperSlide key={item.id}>
          <div
            key={item.id}
            className="bg-white rounded-lg shadow overflow-hidden max-w-32 sm:max-w-40 md:max-w-48 lg:max-w-56 xl:max-w-64"
          >
            <div className="aspect-square bg-gray-200">
              {item.thumbnail && (
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="flex flex-col p-4">
              <div className="text-sm font-semibold mb-2 line-clamp-1">
                {item.title}
              </div>
              <div className="flex justify-between">
                {item.category && (
                  <span className="inline-block px-3 py-1 bg-gray-100 text-xs rounded-full w-fit">
                    {item.category.name}
                  </span>
                )}
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-red-500 text-sm hover:text-red-300"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
