export const CommentForm = () => {
  return (
    <form className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
      <textarea
        placeholder="Add a comment..."
        className="text-[13.3333px] box-border caret-transparent tracking-[normal] leading-[normal] min-h-[100px] resize-y w-full mb-2.5 p-2.5 rounded-md"
      ></textarea>
    </form>
  );
};
