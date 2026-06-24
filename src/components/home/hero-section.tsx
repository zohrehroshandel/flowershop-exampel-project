import CtaButton from "../shared/buttons/cta-button";


export default function HeroSection() {
  return (
    <div className="
      w-full
      min-h-[55vh] md:min-h-[60vh] lg:min-h-[60vh]
      bg-[url('/hero-section-image.png')]
      bg-cover bg-left
    ">
      <div
        className="
          bg-linear-to-b from-[#21234a]/80 to-[#21234a]/40
          flex flex-col gap-7 md:gap-9
          justify-center
          w-full h-full
          px-7 pt-10 pb-14
          lg:pr-30
        "
      >
        {/* عنوان */}
        <div className="flex gap-4 text-white">
          <div className="w-0.5 bg-[#ffffff93] rounded-md"></div>
          <div className="flex flex-col gap-3">
            <h1 className="font-extrabold text-3xl md:text-4xl lg:text-6xl leading-tight">
              گل فروشی آنلاین ؛ سفارش آنلاین انواع گل و گیاه
            </h1>
            <div className="text-[#ffffffd2] font-medium text-lg md:text-[22px] lg:text-3xl">
              FLOR FLORIST
            </div>
          </div>
        </div>

        {/* توضیحات */}
        <div className="flex flex-col gap-2 md:text-[21px]">
          <div className="font-bold text-white">دسته گل زیبای فصل</div>
          <div className="text-[#ffffffe3] leading-relaxed">
            <div>سفارش انواع دسته گل با زیباترین گل های هر فصل</div>
            <div>ارسال فوری درب منزل شما در شهر تهران</div>
          </div>
        </div>

        {/* ✅ CTA */}
        <div className="pt-4">
          <CtaButton
            text="ثبت سفارش"
            className="
              bg-white/90 text-[#21234a]
              px-10 py-2.5
              rounded-xl
              font-bold
              shadow-lg
              hover:bg-white
            "
          />
        </div>
      </div>
    </div>
  );
}

