import balls_icon_41_svg from "@/assets/images/balls-assets/icon-41.svg";
export type AccordionProps = {
  iconUrl: string;
  title: string;
  content: React.ReactNode;
  variant?: string;
};

export const Accordion = (props: AccordionProps) => {
  return (
    <div
      className={`text-[15px] box-border caret-transparent inline-grid leading-[27px] w-full mt-[5px] md:text-base md:leading-[28.8px] ${props.variant || ""}`}
    >
      <details className="text-[15px] bg-stone-50 box-border caret-transparent leading-[27px] rounded-lg md:text-base md:leading-[28.8px]">
        <summary
          role="button"
          className="relative text-[15px] bg-stone-50 box-border caret-transparent flex leading-[15px] p-[15px] rounded-lg md:text-base md:leading-4"
        >
          <div className="text-[15px] items-center box-border caret-transparent gap-x-3 flex basis-[0%] grow leading-[15px] gap-y-3 md:text-base md:leading-4">
            <img
              src={props.iconUrl}
              alt="Icon"
              className="text-[15px] self-center box-border caret-transparent h-5 leading-[15px] w-5 md:text-base md:leading-4"
            />
            <h2 className="text-slate-800 text-[15px] font-semibold box-border caret-transparent leading-[19.5px] max-w-[calc(100%_-_60px)] min-h-4">
              {props.title}
            </h2>
          </div>
          <img
            src={balls_icon_41_svg}
            alt="Icon"
            className="absolute text-[15px] box-border caret-transparent h-[15px] leading-[15px] w-[15px] right-[15px] top-5 md:text-base md:leading-4"
          />
        </summary>
        <div className="text-slate-800 text-[16.5px] box-border caret-transparent leading-[28.5px] overflow-auto mb-[15px] px-[15px] md:text-[17.6px] md:leading-[30.4px] after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-slate-800 after:block after:text-[16.5px] after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[28.5px] after:list-outside after:list-none after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:text-[17.6px] after:md:leading-[30.4px]">
          {props.content}
        </div>
      </details>
    </div>
  );
};
