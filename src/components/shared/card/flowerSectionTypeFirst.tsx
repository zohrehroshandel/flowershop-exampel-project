import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import type { PropsSlideds } from "../../../types/type-propsSlides";
import CtaButton from "../buttons/cta-button";
import { NavBtn } from "../buttons/nav-btn";
import { FlowerCard } from "./flowerCard";

export default function FlowerSectionTypeFirst({
	titleFa,
	titleEn,
	buttonText = "مشاهده همه",
	items,
	onSeeAll,
	onAddToCart,
	reverse,
}: PropsSlideds) {
	return (
		<section dir="rtl" className="w-full bg-[#f7f7fa]">
			<div className="relative rounded-[22px] sm:rounded-[34px] bg-[#f7f7fa] px-3 sm:px-6 py-4 sm:py-8">
				<div className="grid grid-cols-12 items-center gap-4 sm:gap-6">
					{/* ===== متن + دکمه ===== */}
					<div
						className={`col-span-12 lg:col-span-3 ${
							reverse ? "lg:order-2" : "lg:order-1"
						}`}
					>
						<div
							className={[
								"flex h-full items-start justify-center gap-3 sm:gap-6",
								"flex-col",
								reverse ? "lg:flex-col-reverse" : "",
							].join(" ")}
						>
							<CtaButton
								text={buttonText}
								onClick={onSeeAll}
								className="
                  bg-[#3c428c]
                  text-white
                  shadow-md
                  hover:bg-[#5F86BE]
                "
							/>

							<div className="w-full">
								<div className="text-[20px] sm:text-[34px] lg:text-[40px] font-extrabold leading-[1.2] text-neutral-900">
									{titleFa}
								</div>
								<div className="mt-1 sm:mt-3 text-[13px] sm:text-[22px] lg:text-[28px] font-light tracking-[0.18em] sm:tracking-[0.28em] text-neutral-900">
									{titleEn}
								</div>
							</div>
						</div>
					</div>

					{/* ===== اسلایدر ===== */}
					<div
						className={`col-span-12 lg:col-span-9 ${
							reverse ? "lg:order-1" : "lg:order-2"
						}`}
					>
						<div className="relative">
							<NavBtn dir="prev" className="flower-prev-a" />
							<NavBtn dir="next" className="flower-next-a" />

							<Swiper
								modules={[Navigation]}
								navigation={{
									prevEl: ".flower-prev-a",
									nextEl: ".flower-next-a",
								}}
								slidesPerView={2.2}
								spaceBetween={10}
								breakpoints={{
									640: { slidesPerView: 2.6, spaceBetween: 14 },
									768: { slidesPerView: 3, spaceBetween: 18 },
									1024: { slidesPerView: 3, spaceBetween: 26 },
								}}
								className="px-0.5 sm:px-2"
							>
								{items.map((item) => (
									<SwiperSlide key={item.id}>
										<FlowerCard item={item} onAddToCart={onAddToCart} />
									</SwiperSlide>
								))}
							</Swiper>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
