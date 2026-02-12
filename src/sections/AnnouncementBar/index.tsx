export const AnnouncementBar = () => {
  return (
    <div className="text-[15px] box-border caret-transparent leading-[27px] z-[4] md:text-base md:leading-[28.8px]">
      <div className="text-white/80 text-[15px] bg-fixed bg-sky-700 box-border caret-transparent h-full leading-[27px] border-t-white/80 border-b-white/10 border-x-white/80 border-b md:text-base md:leading-[28.8px]">
        <div className="text-[15px] box-border caret-transparent grid [grid-template-areas:'announcements'] grid-cols-[1fr] leading-[27px] max-w-[1400px] mx-auto px-[30px] md:text-base md:leading-[28.8px] md:px-[50px]">
          <div
            role="region"
            aria-label="Announcement"
            className="text-white text-[15px] content-center box-border caret-transparent flex flex-wrap col-end-[announcements] col-start-[announcements] row-end-[announcements] row-start-[announcements] h-full justify-center leading-[27px] w-full md:text-base md:leading-[28.8px]"
          >
            <p className="text-sm box-border caret-transparent tracking-[1px] leading-[18px] min-h-7 text-center py-2 md:text-lg md:leading-[22px] md:min-h-[38px] md:py-2.5">
              <span className="text-sm box-border caret-transparent leading-[18px] md:text-lg md:leading-[22px]">
                ❤️ VALENTINE&#39;S DAY SALE IS LIVE
              </span>
            </p>
          </div>
          <div className="text-[15px] self-center box-border caret-transparent flex col-end-[language-currency] col-start-[language-currency] row-end-[language-currency] row-start-[language-currency] justify-end leading-[27px] md:text-base md:leading-[28.8px]"></div>
        </div>
      </div>
    </div>
  );
};
