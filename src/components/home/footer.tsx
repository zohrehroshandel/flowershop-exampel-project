import BankSvg from "../../assets/svg/bank-cart.svg";
import DeliveredSvg from "../../assets/svg/delivered.svg";
import LikeSvg from "../../assets/svg/like.svg";
import TruckSvg from "../../assets/svg/truck.svg";
import { footerCols } from "../../constants/abjects-areey-of-prodoucts/footerCol";
import { SocialCircle } from "../shared/buttons/SocialCircle";
import { FeatureItem } from "../shared/card/featureItem";

export default function Footer() {
	return (
		<footer className="relative bg-[#f1f3f7] pt-14 sm:pt-20 lg:pt-24">
			{/* Top Features Box */}
			<div className="max-w-7xl mx-auto px-4 z-50 absolute left-1/2 -translate-x-1/2 -top-10 sm:-top-14 lg:-top-16">
				<div className="bg-white rounded-[28px] sm:rounded-[40px] lg:rounded-[48px] shadow-[0_18px_50px_rgba(0,0,0,0.08)] px-5 sm:px-8 lg:px-10 py-8 sm:py-10">
					<div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
						<FeatureItem title="ارسال سریع">
							<img src={BankSvg} className="w-6 h-6" alt="bank" />
						</FeatureItem>

						<FeatureItem title="شرایط فیزیکی سالم">
							<img src={LikeSvg} className="w-6 h-6" alt="like" />
						</FeatureItem>

						<FeatureItem title="پرداخت در محل برای تهران">
							<img src={DeliveredSvg} className="w-6 h-6" alt="delivered" />
						</FeatureItem>

						<FeatureItem title="تضمین کیفیت">
							<img src={TruckSvg} className="w-6 h-6" alt="truck" />
						</FeatureItem>
					</div>
				</div>
			</div>

			{/* Footer Main */}
			<div className=" bg-[#f1f3f7] max-w-7xl mx-auto px-4 pt-10 sm:pt-14 lg:pt-16 pb-10">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
					{/* Right Side - آدرس و شماره تلفن */}
					<div className="lg:col-span-3 order-3 lg:order-1">
						<div className="mt-7 sm:mt-8 space-y-3 sm:space-y-4 text-center lg:text-right">
							<div className="flex items-center justify-center lg:justify-end gap-2 text-sm text-[#111827]/70">
								<span>بازار گل محلاتی انتهای سالن سوم شرقی</span>
								<span>📍</span>
							</div>

							<div className="flex items-center justify-center lg:justify-end gap-2 text-sm text-[#111827]/70">
								<span>09120284787</span>
								<span>📞</span>
							</div>
						</div>
					</div>

					{/* Middle Columns */}
					<div className="lg:col-span-6 order-2 lg:order-2">
						<div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
							{footerCols.map((col) => (
								<div key={col.id}>
									<h3 className="text-base sm:text-lg font-bold text-[#111827] mb-5 sm:mb-6 text-center sm:text-right">
										{col.title}
									</h3>

									<ul className="space-y-3 sm:space-y-4 text-center sm:text-right">
										{col.items.map((it) => (
											<li key={it.id}>
												<a
													href={it.href || "#"}
													className="text-sm text-[#111827]/60 hover:text-[#be0f89] transition"
												>
													{it.label}
												</a>
											</li>
										))}
									</ul>
								</div>
							))}
						</div>
					</div>

					{/* Left Side - راه های ارتباطی */}
					<div className="lg:col-span-3 order-1 lg:order-3">
						<h3 className="text-base sm:text-lg font-bold text-[#111827] mb-5 sm:mb-6 text-center lg:text-right">
							راه های ارتباطی
						</h3>

						{/* Social icons */}
						<div className="flex items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8 sm:mb-10">
							<SocialCircle>
								<img
									src="src/assets/svg/telegram.svg"
									alt="Telegram"
									className="w-6 h-6"
								/>
							</SocialCircle>

							<SocialCircle>
								<img
									src="src/assets/svg/instageram.svg"
									alt="Instagram"
									className="w-6 h-6"
								/>
							</SocialCircle>

							<SocialCircle>
								<img
									src="src/assets/svg/aparat.svg"
									alt="Aparat"
									className="w-6 h-6"
								/>
							</SocialCircle>
						</div>

						{/* Trust logos - تصاویر پایین */}
						<div className="flex items-center justify-center lg:justify-start gap-4 sm:gap-5">
							<img
								src="src/assets/img/ثبت ها/نماد الکترونیک.png"
								alt="نماد الکترونیک"
								className="w-20 sm:w-24"
							/>
							<img
								src="src/assets/img/ثبت ها/نشان ملی ثبت.png"
								alt="نشان ملی ثبت"
								className="w-20 sm:w-24"
							/>
						</div>
					</div>
				</div>
			</div>
			{/* Copyright Notice */}
			<hr className="bg-[#dcdee3] text-[#dcdee3] " />
			<div className=" py-6">
				<p className="text-center text-sm text-[#111827]/60">
					تمامی حقوق متعلق به فلور گاردن است. © 1404-1398
				</p>
			</div>
		</footer>
	);
}
