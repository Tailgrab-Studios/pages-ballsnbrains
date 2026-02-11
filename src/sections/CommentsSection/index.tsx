import { CommentForm } from "@/sections/CommentsSection/components/CommentForm";
import { CommentList } from "@/sections/CommentsSection/components/CommentList";

export const CommentsSection = () => {
  return (
    <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
      <div className="text-black text-[15px] box-border caret-transparent leading-[27px] m-auto py-[50px] md:text-base md:leading-[28.8px]">
        <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-[1400px] mx-auto px-[15px] md:text-base md:leading-[28.8px] md:px-[50px]">
          <h3 className="text-neutral-900 text-[17px] font-semibold box-border caret-transparent leading-[22.1px] my-[17px] md:text-lg md:leading-[23.4px] md:my-[18px]">
            Comments
          </h3>
          <CommentForm />
          <CommentList />
        </div>
      </div>
    </div>
  );
};
