import { Comment } from "@/sections/CommentsSection/components/Comment";
import reviewer1 from "@/assets/images/depoiments/comments/reviewer1.webp";
import reviewer2 from "@/assets/images/depoiments/comments/reviewer2.webp";
import reviewer3 from "@/assets/images/depoiments/comments/reviewer3.webp";
import reviewer4 from "@/assets/images/depoiments/comments/reviewer4.webp";
import reviewer5 from "@/assets/images/depoiments/comments/reviewer5.webp";

export const CommentList = () => {
  return (
    <div className="text-[15px] box-border caret-transparent leading-[27px] mt-5 md:text-base md:leading-[28.8px]">
      <Comment
        avatarUrl={reviewer1}
        avatarClassName="h-[50px] w-[50px]"
        name="Marcus T."
        text="This actually tastes like real coffee. Not earthy or mushroom-y at all. And my energy is smooth all day, no crash at 2pm anymore. Highly recommend!"
        likes="12"
        time="1 h"
        variant=""
      />

      <Comment
        avatarUrl={reviewer2}
        avatarClassName="h-[50px] w-[50px]"
        name="Brandon K."
        text="Bought the 3-month supply. My testosterone went from 410 to 680 in 8 weeks. My deadlift PR went up 40 pounds. This is legit."
        likes="24"
        time="43 min"
        variant=""
      />

      <Comment
        avatarUrl={reviewer3}
        avatarClassName="h-[50px] w-[50px]"
        name="Jason M."
        text="My doctor recommended this before jumping to TRT. Best decision ever. Libido back, energy back, brain fog gone. Feels like I'm 28 again."
        likes="31"
        time="2 h"
        variant=""
      />

      <Comment
        avatarUrl={reviewer4}
        avatarClassName="h-[50px] w-[50px]"
        name="Chris W."
        text="Been using for 6 weeks. Morning wood is back, recovery from workouts is insane, and I'm finally losing that stubborn belly fat. Worth every penny."
        likes="18"
        time="54 min"
        variant=""
      />

      <Comment
        avatarUrl={reviewer5}
        avatarClassName="h-[50px] w-[50px]"
        name="Ryan S."
        text="Skeptical at first but the science checks out. Clinical doses of everything, third-party tested, and it actually works. No more regular coffee for me."
        likes="15"
        time="1 h"
        variant=""
      />
    </div>
  );
};
