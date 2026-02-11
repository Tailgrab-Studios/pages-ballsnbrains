export type TestimonialSectionProps = {
  title: string;
  imageUrl: string;
  testimonialContent: React.ReactNode;
};

export const TestimonialSection = (props: TestimonialSectionProps) => {
  return (
    <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
      <div className="text-black text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-[1400px] mx-auto px-[15px] md:text-base md:leading-[28.8px] md:px-[50px]">
          <div className="text-[15px] box-border caret-transparent flex leading-[27px] md:text-base md:leading-[28.8px]">
            <div className="text-[15px] box-border caret-transparent leading-[27px] w-full md:text-base md:leading-[28.8px] md:w-9/12">
              <div className="text-[26px] font-bold box-border caret-transparent leading-8 pt-[30px] pb-[5px] md:text-[32px] md:leading-[44px]">
                <p className="text-[26px] box-border caret-transparent leading-8 md:text-[32px] md:leading-[44px]">
                  <strong className="text-[26px] font-extrabold box-border caret-transparent leading-8 md:text-[32px] md:leading-[44px]">
                    {props.title}
                  </strong>
                </p>
              </div>
              <div className="text-[15px] box-border caret-transparent leading-[0px] md:text-base">
                <img
                  src={props.imageUrl}
                  alt=""
                  className="text-[15px] box-border caret-transparent w-full mt-2.5 rounded-[15px] md:text-base"
                />
              </div>
              <div className="text-base bg-green-50 box-border caret-transparent tracking-[normal] leading-6 px-2.5 border-[3px] border-solid md:text-[17px] md:leading-[25px]">
                {props.testimonialContent}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
