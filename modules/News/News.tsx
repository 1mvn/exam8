import GalleryCard from "@/components/GalleryCard";
import { useState } from "react";

const News = () => {
  const gallery = [
    { id: 1, image: "/news1.png", description: "Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной. ", avatar: "/avatarSergey.svg", name: "Сергей" },
    { id: 2, image: "/news2.png", description: "Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной. ", avatar: "/avatarSergey.svg", name: "Сергей" },
    { id: 3, image: "/news3.png", description: "Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной. ", avatar: "/avatarSergey.svg", name: "Сергей" },
    { id: 4, image: "/news1.png", description: "Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной. ", avatar: "/avatarSergey.svg", name: "Сергей" },
    { id: 5, image: "/news2.png", description: "Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной. ", avatar: "/avatarSergey.svg", name: "Сергей" },
    { id: 6, image: "/news3.png", description: "Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной. ", avatar: "/avatarSergey.svg", name: "Сергей" },
    { id: 7, image: "/news1.png", description: "Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной. ", avatar: "/avatarSergey.svg", name: "Сергей" },
    { id: 8, image: "/news2.png", description: "Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной. ", avatar: "/avatarSergey.svg", name: "Сергей" },
    { id: 9, image: "/news3.png", description: "Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной. ", avatar: "/avatarSergey.svg", name: "Сергей" },
  ];

  const itemsPerPage = 3;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(gallery.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = gallery.slice(startIndex, startIndex + itemsPerPage);
  return (
    <section>
      <div className="grid grid-cols-3 gap-10 justify-items-center mt-40">
        {currentItems.map((item) => (
          <GalleryCard key={item.id} image={item.image} description={item.description} avatar={item.avatar} name={item.name} />))}
      </div>
      <div className="grid grid-cols-3 gap-10 justify-items-center mt-40">
        {currentItems.map((item) => (
          <GalleryCard key={item.id} image={item.image} description={item.description} avatar={item.avatar} name={item.name} />))}
      </div>
      <div className="flex justify-center items-center gap-3 mt-30">
        {[...Array(totalPages)].map((_, index) => {
          const page = index + 1;
          return (
            <button key={page} onClick={() => setCurrentPage(page)} className={`w-8 h-8 rounded-full border border-gray-800 flex items-center justify-center transition
                  ${currentPage === page ? "bg-[#F5D7D7] text-black " : "bg-white/40 text-black/80 hover:bg-white"}`}>
              {page}
            </button>
          );
        })}
        <div className="w-8 h-8 rounded-full bg-black/20 hover:bg-white flex items-center justify-center text-[15px]">...</div>
        <button onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))} className="w-2 h-2 rounded-full bg-black/0 hover:text-gray/70 flex items-center justify-center text-[35px]">›</button>
      </div>
    </section>
  )
}

export default News