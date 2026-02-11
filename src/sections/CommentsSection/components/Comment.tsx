export type CommentProps = {
  avatarUrl: string;
  avatarClassName: string;
  name: string;
  text: string;
  likes: string;
  time: string;
  variant: string;
};

import likeFacebook from "@/assets/images/icons/like.jpg";

export const Comment = (props: CommentProps) => {
  return (
    <div
      className={`text-[15px] box-border caret-transparent gap-x-2.5 flex leading-[27px] gap-y-2.5 mt-[15px] md:text-base md:leading-[28.8px]${props.variant === "alternate" ? " ml-[60px]" : ""}`}
    >
      <img
        src={props.avatarUrl}
        className={`text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px] ${props.avatarClassName}`}
      />
      <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="text-indigo-800 text-sm font-semibold box-border caret-transparent leading-[18px] mb-2.5">
          {props.name}
        </div>
        <div className="text-sm box-border caret-transparent leading-[18px] mb-2.5">
          {props.text}
        </div>
        <div className="text-[15px] items-center box-border caret-transparent flex leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="text-indigo-800 text-xs box-border caret-transparent leading-[15px] mr-1.5">
            Like · Reply ·
          </div>
          <img
            src={likeFacebook}
            className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]"
          />
          <div className="text-zinc-500 text-xs box-border caret-transparent leading-[15px] ml-[5px]">
            {props.likes} · {props.time}
          </div>
        </div>
      </div>
    </div>
  );
};
