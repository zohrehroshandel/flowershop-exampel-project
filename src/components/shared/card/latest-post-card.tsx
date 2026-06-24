type LatestPostCardProps = {
  img: string;
  title: string;
};

export default function LatestPostCard({
  img,
  title,
}: LatestPostCardProps) {
  return (
    <div className="w-65 h-60 bg-white rounded-4xl overflow-hidden">
      <div className="w-full h-40">
        <img src={img} alt="" className="w-full h-full" />
      </div>
      <div className="w-full h-20 px-6 flex justify-center items-center text-center">
        <div className="font-medium text-[#2e3436]">
          {title}
        </div>
      </div>
    </div>
  );
}
