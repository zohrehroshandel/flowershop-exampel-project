import CategoryCard from "../shared/card/category-card";
import pot from "../../assets/images/pot.webp";
import flower_box from "../../assets/images/flower-box.webp";
import daste from "../../assets/images/daste.webp";
import jam from "../../assets/images/jam.webp";

const categoryArrays = [
  {
    img: pot,
    title: "گل آپارتمانی",
  },
  {
    img: flower_box,
    title: "باکس گل",
  },
  {
    img: daste,
    title: "سبد گل",
  },
  {
    img: jam,
    title: "جام گل",
  },
];

export default function Categories() {
  return (
    <div className="w-full flex flex-col justify-center items-center pt-30 pb-8 bg-[#f7f7fa] md:px-20">
      <h3 className="text-center font-bold text-3xl pb-10">
        گل فروشی فلور
      </h3>

      <div
        className="
          flex  items-center justify-center gap-4 overflow-x-auto px-4
          md:grid md:grid-cols-2 md:gap-9 md:overflow-visible
          lg:grid-cols-4 lg:gap-x-30 lg:px-20
        "
      >
        {categoryArrays.map((item) => (
          <CategoryCard
            key={item.title}
            img={item.img}
            title={item.title}
          />
        ))}
      </div>
    </div>
  );
}
