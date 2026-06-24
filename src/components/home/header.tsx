import { NavLink } from "react-router-dom";
import burger_menu from "../../assets/svg/burger-menu.svg";
import login from "../../assets/svg/login-svgrepo-com.svg";
import cart from "../../assets/svg/order4.svg";
import search from "../../assets/svg/search-1.svg";
import { ROUTES } from "../../routes/route-path";

export default function Header() {
  return (
    <header>
      {/* top bar */}
      <div className="w-full h-15 md:h-13.75 bg-header-img bg-[#EEE2FA] flex justify-center items-center">
        <div className="font-medium text-[#9C1AEC] lg:text-3xl">
          FLOR FLORIST
        </div>
      </div>

      {/* main header */}
      <div className="w-full h-31 bg-[#f7f7fa] md:h-20 lg:h-23.25 px-3.75 py-4 flex justify-between lg:px-25">
        {/* left */}
        <div className="flex flex-col justify-between md:flex-row md:gap-2 md:items-center">
          <div className="lg:hidden">
            <img src={burger_menu} alt="" />
          </div>

          {/* search - mobile icon only */}
          <NavLink
            to={ROUTES.search}
            className="flex items-center justify-center h-12.75 w-12.75 bg-[#ededf0] rounded-lg lg:hidden"
          >
            <img src={search} alt="search" />
          </NavLink>

          {/* menu for lg */}
          <div className="hidden lg:flex text-gray-500 font-medium text-xl gap-7">
            <NavLink to="" className="text-base">خانه</NavLink>
            <NavLink to="" className="text-base">دسته بندی</NavLink>
            <NavLink to="" className="text-base">گل آپارتمانی</NavLink>
            <NavLink to="" className="text-base">گل روز مادر</NavLink>
            <NavLink to="" className="text-base">بلاگ</NavLink>
          </div>
        </div>

        {/* right */}
        <div className="flex flex-col items-end justify-between md:flex-row md:items-center">
          <div className="flex items-center md:hidden">
            <div className="font-mono text-gray-600">
              FLOR FLORIST
            </div>
          </div>

          <div className="flex gap-3">
            {/* login - mobile icon only */}
            <NavLink
              to={ROUTES.login}
              className="p-2 bg-[#ededf0] rounded-lg flex items-center cursor-pointer lg:hidden"
            >
              <img className="w-5" src={login} alt="login" />
            </NavLink>

            {/* cart - mobile icon only */}
            <NavLink
              to=""
              className="p-2 bg-[#ededf0] rounded-lg flex items-center cursor-pointer lg:hidden"
            >
              <img src={cart} alt="cart" />
            </NavLink>

            {/* login - desktop */}
            <div className="hidden lg:flex p-2 gap-2 bg-[#ededf0] rounded-lg items-center px-5 cursor-pointer">
              <NavLink to={ROUTES.login} className="font-medium">
                ورود یا ثبت نام
              </NavLink>
              <img className="w-5" src={login} alt="" />
            </div>

            {/* cart - desktop */}
            <div className="hidden lg:flex p-2 gap-2 bg-[#ededf0] rounded-lg items-center px-5 cursor-pointer">
              <NavLink to="" className="font-medium">
                (+) سبد خرید
              </NavLink>
              <img src={cart} alt="" />
            </div>

            {/* search - desktop */}
            <div className="hidden lg:flex gap-1 items-center h-12.75 bg-[#ededf0] pl-3 rounded-lg">
              <input type="text" className="h-full outline-0 pr-2" />
              <img className="w-5" src={search} alt="" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
