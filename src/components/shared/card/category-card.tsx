type CategoryCardProps = {
  img: string;
  title: string;
};


export default function CategoryCard({ img, title }: CategoryCardProps) {
  return (
    <div className="flex flex-col items-center shrink-0">
      
      {/* Image */}
      <div
        className="
          rounded-full bg-white shadow-2xl
          flex items-center justify-center
          hover:-translate-y-2 duration-300 cursor-pointer
          
          w-20 h-20
          sm:w-24 sm:h-24
          lg:w-40 lg:h-40
        "
      >
        <div className="w-[94%] h-[94%] rounded-full overflow-hidden">
          <img
            src={img}
            alt={title}
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      </div>

      {/* Title */}
      <div
        className="
          mt-2 text-center font-bold text-gray-600
          text-xs sm:text-sm lg:text-lg
          whitespace-nowrap
        "
      >
        {title}
      </div>
    </div>
  );
}

