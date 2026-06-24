import { flower } from "../../constants/muk-data/muk-data";
import Categories from "./categories";
import FlowerHomeSections from "./flowerHomeSections";
import Footer from "./footer";
import Header from "./header";
import HeroSection from "./hero-section";
import LatestPosts from "./latest-posts";

export default function Home() {
	return (
		<div className="bg-[#f7f8fa]">
			<Header />
			<HeroSection />
			<Categories />
			{/* zohreh */}
			<FlowerHomeSections items={flower} />
			{/* /sayna/ */}
			<LatestPosts />
			<Footer />
		</div>
	);
}
