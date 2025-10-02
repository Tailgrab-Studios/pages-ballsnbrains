import React from "react";
import Logo from "../Logo/Logo";
import CartIcon from "./CartIcon";
import Banner from "./Banner/Banner";

const Header: React.FC = () => {
  return (
    <header className="">
      <div className="flex items-center justify-between mx-auto gap-4 px-4">
        <Logo width={260} height={130} />
        <div className="bg-primary rounded-full p-2 flex items-center justify-center">
          <CartIcon size={35} color="text-white" className="cursor-pointer" />
        </div>
      </div>
      <Banner />
    </header>
  );
};

export default Header;
