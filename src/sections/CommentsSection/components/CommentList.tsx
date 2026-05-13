import { Comment } from "@/sections/CommentsSection/components/Comment";
import reviewer1 from "@/assets/images/depoiments/comments/reviewer1.webp";
import reviewer2 from "@/assets/images/depoiments/comments/reviewer2.webp";
import reviewer3 from "@/assets/images/depoiments/comments/reviewer3.webp";
import reviewer4 from "@/assets/images/depoiments/comments/reviewer4.webp";
import reviewer5 from "@/assets/images/depoiments/comments/reviewer5.webp";
import depoiment1 from "@/assets/images/depoiments/depoiment1.webp";
import depoiment2 from "@/assets/images/depoiments/depoiment2.webp";

export const CommentList = () => {
  return (
    <div className="text-[15px] box-border caret-transparent leading-[27px] mt-5 md:text-base md:leading-[28.8px]">
      <Comment
        avatarUrl={reviewer1}
        avatarClassName="h-[50px] w-[50px]"
        name="Marcus T."
        text="This actually tastes like real coffee. Not earthy or mushroom-y at all. And my energy is smooth all day, no crash at 2pm anymore. Highly recommend!"
        likes="47"
        time="1 h"
        variant=""
      />

      <Comment
        avatarUrl={reviewer2}
        avatarClassName="h-[50px] w-[50px]"
        name="Brandon K."
        text="Bought the 3-month supply. My testosterone went from 410 to 680 in 8 weeks. My deadlift PR went up 40 pounds. This is legit."
        likes="89"
        time="43 min"
        variant=""
      />

      <Comment
        avatarUrl={reviewer1}
        avatarClassName="h-[50px] w-[50px]"
        name="Tom H."
        text="Same here Brandon — the energy shift alone was worth it for me. Didn't even need the bloodwork to know something was different."
        likes="21"
        time="38 min"
        variant="alternate"
      />

      <Comment
        avatarUrl={reviewer3}
        avatarClassName="h-[50px] w-[50px]"
        name="Jason M."
        text="My doctor recommended this before jumping to TRT. Best decision ever. Libido back, energy back, brain fog gone. Feels like I'm 28 again."
        likes="113"
        time="2 h"
        variant=""
      />

      <Comment
        avatarUrl={reviewer4}
        avatarClassName="h-[50px] w-[50px]"
        name="Chris W."
        text="Been using for 6 weeks. Morning wood is back, recovery from workouts is insane, and I'm finally losing that stubborn belly fat. Worth every penny."
        likes="64"
        time="54 min"
        variant=""
      />

      <Comment
        avatarUrl={reviewer5}
        avatarClassName="h-[50px] w-[50px]"
        name="Ryan S."
        text="Skeptical at first but the science checks out. Clinical doses of everything, third-party tested, and it actually works. No more regular coffee for me."
        likes="38"
        time="1 h"
        variant=""
      />

      <Comment
        avatarUrl={depoiment1}
        avatarClassName="h-[50px] w-[50px] object-cover object-top rounded-full"
        name="Michael R."
        text="My wife has been using this for the past month and I noticed results before she even told me. My doctor said this is actually the alternative I should try before we discuss TRT. According to reports, the alternative is a lifesaver."
        likes="76"
        time="3 h"
        variant=""
      />

      <Comment
        avatarUrl={reviewer3}
        avatarClassName="h-[50px] w-[50px]"
        name="Jason M."
        text="Wow that looks great, but any packages were well packaged and arrive fast? I ordered mine a week ago and it still hasn't shown up."
        likes="11"
        time="2 h"
        variant="alternate"
      />

      <Comment
        avatarUrl={reviewer1}
        avatarClassName="h-[50px] w-[50px]"
        name="Derek M."
        text="Has anyone tried this? I have been looking for a long time and my wife said that I, as a man, could try it if it was not aging too. According to reports, the alternative is a lifesaver."
        likes="29"
        time="4 h"
        variant=""
      />

      <Comment
        avatarUrl={reviewer2}
        avatarClassName="h-[50px] w-[50px]"
        name="Brandon K."
        text="I ordered mine. I have been testing it for several months now. I can already see significant testosterone reduction and my skin finally looks young again. I still cannot believe that there is actually an alternative that works."
        likes="53"
        time="3 h"
        variant="alternate"
      />

      <Comment
        avatarUrl={reviewer4}
        avatarClassName="h-[50px] w-[50px]"
        name="Agnes B."
        text="I ordered now! I can't wait."
        likes="8"
        time="2 h"
        variant=""
      />

      <Comment
        avatarUrl={reviewer5}
        avatarClassName="h-[50px] w-[50px]"
        name="Patricia K."
        text="I really want to try it a bottle!"
        likes="6"
        time="1 h"
        variant=""
      />

      <Comment
        avatarUrl={reviewer2}
        avatarClassName="h-[50px] w-[50px]"
        name="Steve K."
        text="Does anyone know how long shipping takes? I want to buy one for my friend."
        likes="14"
        time="45 min"
        variant=""
      />

      <Comment
        avatarUrl={reviewer3}
        avatarClassName="h-[50px] w-[50px]"
        name="Valentina L."
        text="Mine came around after about a week."
        likes="7"
        time="40 min"
        variant="alternate"
      />

      <Comment
        avatarUrl={reviewer1}
        avatarClassName="h-[50px] w-[50px]"
        name="Karen R."
        text="Mine arrived in about 5 days. Perfect gift!"
        likes="5"
        time="35 min"
        variant="alternate"
      />

      <Comment
        avatarUrl={depoiment2}
        avatarClassName="h-[50px] w-[50px] object-cover object-top rounded-full"
        name="Mary K."
        text="My wife doesn't have Facebook, but she read that this is the best serum there is. I can confirm that after 4 weeks you can already see the first results!"
        likes="91"
        time="5 h"
        variant=""
      />

      <Comment
        avatarUrl={reviewer4}
        avatarClassName="h-[50px] w-[50px]"
        name="Laura P."
        text="This is the best serum I have ever tried. Bought it for my husband today. This is worth the money. I have used many things before but this lotion serum has made my older lighter than ever. Two of my colleagues bought it immediately and love it!"
        likes="144"
        time="6 h"
        variant=""
      />

      <Comment
        avatarUrl={reviewer5}
        avatarClassName="h-[50px] w-[50px]"
        name="Anna M."
        text="I absolutely love for colleagues result, hard to get over for my sister today too as she won't stop using ours!"
        likes="32"
        time="5 h"
        variant="alternate"
      />

      <Comment
        avatarUrl={reviewer3}
        avatarClassName="h-[50px] w-[50px]"
        name="Camilla M."
        text="OMC Ohman, I am so glad they still had some in today. I used to buy a bottle right away before it sells out again!"
        likes="18"
        time="4 h"
        variant="alternate"
      />

      <Comment
        avatarUrl={reviewer1}
        avatarClassName="h-[50px] w-[50px]"
        name="Phil R."
        text="Thanks, order coming! I will tried the serum tonight."
        likes="9"
        time="3 h"
        variant=""
      />
    </div>
  );
};
