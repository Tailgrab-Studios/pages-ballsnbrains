import { ArticleContainer } from "@/sections/ArticleSection/components/ArticleContainer";

export const ArticleSection = () => {
  return (
    <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
      <div className="text-black text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <ArticleContainer />
      </div>
    </div>
  );
};
