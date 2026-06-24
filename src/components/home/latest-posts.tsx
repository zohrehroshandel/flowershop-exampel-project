import engineers from "../../assets/images/flower-for-engineers-day.webp";
import narcissus from "../../assets/images/types-of-narcissus.jpg";
import orchids from "../../assets/images/types-of-orchids.webp";
import watering_planet from "../../assets/images/watering-plants-in-autumn.webp";
import LatestPostCard from "../shared/card/latest-post-card";

const LatestPostsArray = [
	{
		img: orchids,
		title: "انواع گل ارکیده : معرفی 26 گل ارکیده با عکس + شرایط",
	},
	{
		img: narcissus,
		title: "انواع گل نرگس : معرفی مشخصات و شرایط نگهداری",
	},
	{
		img: engineers,
		title: "گل برای روز مهندس : معرفی 17 گل برای تبریک روز",
	},
	{
		img: watering_planet,
		title: "آبیاری گیاهان در پاییز و زمستان : نحوه و زمان آبیاری",
	},
];
export default function LatestPosts() {
	return (
		<div className="w-full bg-[#f7f8fa] py-10 px-20 mb-40">
			<div className="text-center font-bold text-2xl pb-10">آخرین مطالب</div>
			<div className="grid grid-cols-1 gap-y-5 md:grid-cols-2 lg:grid-cols-4 justify-items-center">
				{LatestPostsArray.map((item, index) => (
					<LatestPostCard key={index} img={item.img} title={item.title} />
				))}
			</div>
			<a
				className=" text-blue-900 text-lg font-bold flex justify-center items-center pt-10"
				href=""
			>
				{" "}
				مشاهده همه مطالب{" "}
			</a>
		</div>
	);
}
