import LogoImage from "@/assets/images/logo-balls-black.svg";

export const Logo = () => {
  return (
    <a
      href="/"
      className="text-neutral-900 text-sm box-border caret-transparent block col-end-[heading] col-start-[heading] row-end-[heading] row-start-[heading] leading-[0px] text-center underline-offset-[3px] w-full ml-0 md:justify-self-start md:ml-[-7.5px] md:text-start"
    >
      <div className="box-border caret-transparent inline-block text-center underline-offset-[3px] w-[100px] md:text-start md:w-[150px]">
        <img
          src={LogoImage}
          alt="Balls & Brains"
          className="box-border caret-transparent max-w-full text-center underline-offset-[3px] w-full md:text-start"
        />
      </div>
    </a>
  );
};
