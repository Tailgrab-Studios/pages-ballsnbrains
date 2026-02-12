export const DesktopNavigation = () => {
  return (
    <nav className="text-[15px] box-border caret-transparent hidden col-end-[navigation] col-start-[navigation] row-end-[navigation] row-start-[navigation] leading-[27px] min-h-0 min-w-0 -ml-3 md:text-base md:block md:leading-[28.8px] md:min-h-[auto] md:min-w-[auto] md:ml-0 md:justify-self-start">
      <ul
        role="list"
        className="text-[15px] box-border caret-transparent flex flex-wrap justify-start leading-[27px] list-none pl-0 md:text-base md:leading-[28.8px]"
      >
        <li className="text-[15px] box-border caret-transparent leading-[27px] min-h-0 min-w-0 md:text-base md:leading-[28.8px] md:min-h-[auto] md:min-w-[auto]">
          <a
            href="https://ballsnbrains.com"
            className="text-slate-800 text-sm font-medium box-border caret-transparent flex items-start justify-start leading-[18.2px] uppercase underline-offset-[3px] p-3"
          >
            <span className="text-black text-base box-border caret-transparent block leading-[22px] min-h-0 min-w-0 underline underline-offset-[3px] md:min-h-[auto] md:min-w-[auto]">
              Testosterone Coffee
            </span>
          </a>
        </li>
      </ul>
    </nav>
  );
};
