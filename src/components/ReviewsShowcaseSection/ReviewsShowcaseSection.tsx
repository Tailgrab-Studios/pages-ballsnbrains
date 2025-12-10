import React from "react";
import { Star } from "lucide-react";
import verifiedIcon from "@/assets/images/icons/verify-blue.svg";
import thumbsUpIcon from "@/assets/images/icons/arrow-up.svg";
import thumbsDownIcon from "@/assets/images/icons/arrow-down.svg";
import recommendIcon1 from "@/assets/images/icons/hearth-comments.svg";

import bgBalls from "@/assets/images/bg-balls.webp";

interface StarRatingProps {
  rating: number;
  maxRating?: number;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, maxRating = 5 }) => {
  const stars = [];

  for (let i = 1; i <= maxRating; i++) {
    const isFilled = i <= rating;
    stars.push(
      <Star
        key={i}
        aria-hidden="true"
        className="w-5 h-5"
        stroke={isFilled ? "#FFD700" : "#cccccc"}
        fill={isFilled ? "#FFD700" : "none"}
        strokeWidth={isFilled ? 1.2 : 1.6}
      />
    );
  }

  return (
    <div
      className="flex gap-1"
      aria-label={`${rating} out of ${maxRating} stars`}
      role="img"
    >
      {stars}
    </div>
  );
};

interface ReviewCardProps {
  avatar: string;
  name: string;
  rating: number;
  title: string;
  review: string;
  timeAgo: string;
  wouldRecommend?: boolean;
  recommendIcon?: string;
}

const ReviewCard: React.FC<ReviewCardProps> = ({
  avatar,
  name,
  rating,
  title,
  review,
  timeAgo,
  wouldRecommend = true,
  recommendIcon,
}) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={20}
        className={`${
          index < rating
            ? "fill-yellow-400 text-yellow-400"
            : "fill-gray-200 text-gray-200"
        }`}
      />
    ));
  };

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row lg:items-start lg:justify-between w-full py-8 px-6 bg-white rounded-lg">
        {/* User Info Section */}
        <div className="flex flex-col lg:pr-[36px] lg:pb-[25px] mb-4 lg:mb-0 sm:min-w-[220px] sm:max-w-[220px]">
          <div className="flex items-start lg:justify-start mb-3 gap-3">
            {/* Avatar */}
            <div className="flex items-center border border-gray-300 rounded-[23px] p-[3px]">
              <div className="flex items-center justify-center bg-[#C49A43]/20 rounded-[19px] w-[38px] h-[38px]">
                <span className="text-gray-800 font-arial text-[14px] font-bold">
                  {avatar}
                </span>
              </div>
            </div>

            {/* Name and Verified */}
            <div className="relative">
              <div className="mb-1">
                <span className="text-gray-800 font-inter text-[15px] leading-[19px] font-bold">
                  {name}
                </span>
              </div>
              <div className="flex items-center">
                <img
                  src={verifiedIcon}
                  alt="verified"
                  className="w-[14px] h-[14px] mr-1"
                />
                <span className="text-gray-600 font-inter text-[13px] leading-[14px]">
                  Verified buyer
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Review Content Section */}
        <div className="flex flex-col w-full">
          {/* Stars and Time */}
          <div className="flex flex-row justify-between mb-4">
            <div className="flex items-center gap-1 mb-2 lg:mb-0">
              {renderStars(rating)}
            </div>
            <span className="text-gray-600 font-inter text-[13px] leading-[21px] opacity-80 lg:ml-4">
              {timeAgo}
            </span>
          </div>

          {/* Review Title */}
          <h3 className="text-gray-800 font-inter text-[18px] font-bold leading-[27px] mb-3">
            {title}
          </h3>

          {/* Review Text */}
          <p className="text-gray-700 font-inter text-[15px] leading-[24px] mb-6">
            {review}
          </p>

          {/* Would Recommend and Actions */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            {wouldRecommend && (
              <div className="flex items-center mb-4 lg:mb-0">
                {recommendIcon && (
                  <div className="flex items-center mr-2">
                    <img
                      src={recommendIcon}
                      alt="recommend"
                      className="w-[12px] h-[11px]"
                    />
                  </div>
                )}
                <span className="text-gray-700 font-inter text-[13px] leading-[14px] font-semibold">
                  Would recommend
                </span>
              </div>
            )}

            {/* Helpful Actions */}
            <div className="flex items-center">
              <span className="text-gray-600 font-inter text-[13px] leading-[14px] mr-2 hidden sm:flex">
                Helpful
              </span>
              <img
                src={thumbsUpIcon}
                alt="thumbs up"
                className="w-[14px] h-[14px] mr-2 opacity-50"
              />
              <div className="w-[1px] h-[14px] bg-gray-300 mr-2"></div>
              <img
                src={thumbsDownIcon}
                alt="thumbs down"
                className="w-[14px] h-[14px] opacity-50"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ReviewsShowcaseSectionProps {
  className?: string;
}

const ReviewsShowcaseSection: React.FC<ReviewsShowcaseSectionProps> = ({
  className = "",
}) => {
  const [visibleCount, setVisibleCount] = React.useState<number>(5);
  const reviews: ReviewCardProps[] = [
    {
      avatar: "CB",
      name: "Chris B., 39",
      rating: 5,
      title: "Morning Wood Is Back—My Wife Is VERY Happy",
      review:
        "I hadn't had morning wood in over a year. Thought it was just 'getting older.' Week 5 on Balls and Brains? Boom. Back. And my libido came roaring back with it. My wife noticed before I even said anything. This isn't just 'better energy.' This is full masculine restoration.",
      timeAgo: "2 weeks ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "ML",
      name: "Marcus L., 41",
      rating: 5,
      title: "I Stopped Making Excuses. My Marriage Is Saved.",
      review:
        "I was exhausted every night. Too tired for intimacy. Making excuses week after week. My wife was frustrated. I was guilty. This saved us. By Week 6, I had energy AND desire. We're connecting again. I can't believe a coffee swap fixed what I thought was permanent.",
      timeAgo: "3 weeks ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "KH",
      name: "Kevin H., 44",
      rating: 5,
      title: "I'm Calm, Present, and My Wife Says I'm 'Back'",
      review:
        "I was stressed, irritable, zero patience with my kids. This changed everything. I'm calmer. More focused. More present with my family. My wife said 'You're back—I missed you.' This is way more than libido. It's about being the man and father I'm supposed to be.",
      timeAgo: "1 month ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "GS",
      name: "Greg S., 41",
      rating: 5,
      title: "Three doctors dismissed me. This didn't.",
      review:
        "380, 395, 410. Three different doctors. All said 'normal.' I knew something was wrong. 8 weeks of Balls and Brains: 640. Finally feel like myself again.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "RP",
      name: "Ryan P., 44",
      rating: 5,
      title: "Testosterone: 355 → 590 in 10 weeks",
      review:
        "Was about to start TRT injections. Wife begged me to try something natural first. Best decision we ever made. Avoided needles for life.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "MH",
      name: "Marcus H., 39",
      rating: 5,
      title: "Doctor said I was 'fine' at 375",
      review:
        "Fine? I couldn't stay awake past 8 PM. Zero libido. Brain fog every day. Now at 620. Doctor finally admitted I was right all along.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "SK",
      name: "Steve K., 47",
      rating: 5,
      title: "Cancelled my TRT appointment",
      review:
        "Had TRT consultation scheduled. Tried this for 60 days first. T went from 340 to 580. Called and cancelled. Don't need pharmaceutical dependency.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "JR",
      name: "James R., 36",
      rating: 5,
      title: "Too young for TRT, too tired to function",
      review:
        "At 36, I refused to believe TRT was my only option. 390 → 665 in 12 weeks. Energy back. Sex drive back. No injections needed.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "AD",
      name: "Anthony D., 43",
      rating: 5,
      title: "Wife noticed before I did",
      review:
        "She said I was different. More energy. More confident. More... interested. Got labs done: 410 → 695. She's a believer now too.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "KW",
      name: "Kevin W., 48",
      rating: 5,
      title: "Almost gave up on natural solutions",
      review:
        "Tried every testosterone supplement on Amazon. Nothing worked. This actually did. 365 → 610. Finally found something that isn't BS.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "DM",
      name: "Derek M., 40",
      rating: 5,
      title: "My endocrinologist was shocked",
      review:
        "Showed him my before/after labs. 385 → 670. Asked what I was taking. Now he's recommending it to other patients before TRT.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "PT",
      name: "Paul T., 45",
      rating: 5,
      title: "Saved $400/month avoiding TRT",
      review:
        "TRT clinic quoted me $450/month. Tried this at $50/month instead. T went from 360 to 615. Saving $4,800/year AND keeping natural production.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "NB",
      name: "Nathan B., 37",
      rating: 5,
      title: "Finally proved my doctor wrong",
      review:
        "'It's just stress.' 'You're getting older.' 'Your levels are normal.' Bullshit. 8 weeks: 405 → 680. Brought the labs to my next appointment. He had nothing to say.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "RL",
      name: "Robert L., 42",
      rating: 5,
      title: "Morning wood returned in 3 weeks",
      review:
        "Hadn't had consistent morning wood in 2 years. Doctor said it was 'normal aging.' Week 3 of Balls and Brains: back like I'm 25. Labs confirmed why.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "CM",
      name: "Carlos M., 46",
      rating: 5,
      title: "Gym gains finally came back",
      review:
        "Couldn't build muscle no matter what. Trainer said my T was probably low. Doctor said 395 was 'fine.' After 10 weeks at 650, I'm finally seeing results again.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "MJ",
      name: "Matt J., 38",
      rating: 5,
      title: "Insurance denied TRT. This worked better.",
      review:
        "Doctor finally agreed to prescribe TRT. Insurance said no. Blessing in disguise. 370 → 645 naturally. Don't need their approval anymore.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "WC",
      name: "William C., 49",
      rating: 5,
      title: "Avoided TRT at 49",
      review:
        "Thought I was too old for natural optimization. Wrong. 345 → 595 in 12 weeks. Proving age is just a number when your hormones are right.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "SO",
      name: "Sean O., 41",
      rating: 5,
      title: "Four years of 'you're normal' finally over",
      review:
        "Four years. Four doctors. Same answer: 'Your 385 is normal.' Four cups of coffee just to survive. Now at 670 with ONE cup of this. Should've found it sooner.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "TH",
      name: "Trevor H., 44",
      rating: 5,
      title: "My urologist changed his mind",
      review:
        "Urologist pushed TRT hard. I said give me 90 days. Came back with labs: 350 → 620. He admitted natural optimization should be first-line treatment.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "BF",
      name: "Brian F., 37",
      rating: 5,
      title: "Too young for this shit",
      review:
        "37 years old feeling like 60. Doctor shrugged at my 395. Refused to accept that. 8 weeks later: 685. Energy of a 25-year-old again.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "AT",
      name: "Alex T., 43",
      rating: 5,
      title: "Testosterone: 375 → 655. Marriage saved.",
      review:
        "Dead bedroom for 18 months. Wife thought I didn't find her attractive. It was my T at 375. Now at 655. We're like newlyweds again.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "DV",
      name: "Daniel V., 46",
      rating: 5,
      title: "Competed with 25-year-olds again",
      review:
        "Work in tech. Surrounded by sharp young guys. Couldn't keep up mentally. 390 → 640. Now I'm outperforming them in meetings. Age advantage is back.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "JB",
      name: "Jeff B., 40",
      rating: 5,
      title: "Showed my doctor the receipts",
      review:
        "Printed my labs. Before: 405. After: 690. Handed them to my doctor who told me I was 'fine.' He asked for the product name. Vindication.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "EN",
      name: "Eric N., 42",
      rating: 5,
      title: "No more afternoon naps",
      review:
        "Used to need a 2 PM nap just to make it through the day. Doctor blamed stress. T was 365. Now 615. Haven't napped in 2 months. Energy all day.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "TG",
      name: "Tony G., 45",
      rating: 5,
      title: "Finally off the TRT fence",
      review:
        "Sat on the TRT decision for 2 years. Scared of needles. Scared of dependency. This gave me a third option. 380 → 625. Decision made. No needles.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "RD",
      name: "Rick D., 39",
      rating: 5,
      title: "Wife stopped suggesting TRT",
      review:
        "She researched TRT side effects. Fertility issues scared us both. Tried this instead. 400 → 670. Now planning our second kid. TRT would've ruined that.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "JM",
      name: "Justin M., 41",
      rating: 5,
      title: "Belly fat finally moving",
      review:
        "Couldn't lose the gut no matter what. Trainer said check testosterone. Doctor said 410 was 'normal range.' 10 weeks later at 665: down 15 lbs. Abs visible.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "CP",
      name: "Chad P., 47",
      rating: 5,
      title: "Outlifting guys half my age",
      review:
        "Gym humbled me at 47. Kids were moving more weight. T came back at 355. 'Normal.' 12 weeks later at 605: hit a 405 squat PR. Not bad for 'normal.'",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "VR",
      name: "Victor R., 38",
      rating: 5,
      title: "Second opinion was Balls and Brains",
      review:
        "First doctor: 'You're fine at 390.' Second doctor: 'Maybe try TRT.' Third opinion was this. 390 → 680. Should've been my first choice.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "LA",
      name: "Luke A., 44",
      rating: 5,
      title: "Blood work shut my doctor up",
      review:
        "'Supplements don't work.' That's what he said. Came back 10 weeks later. 370 → 640. Asked him to repeat that. He couldn't.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "GW",
      name: "George W., 48",
      rating: 5,
      title: "Kids finally have their dad back",
      review:
        "Too exhausted to play with my kids. Fell asleep at their games. Doctor said 360 was 'age-appropriate.' Now at 610. Coaching their team. Present again.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "AS",
      name: "Aaron S., 40",
      rating: 5,
      title: "HR nightmare avoided",
      review:
        "Brain fog was killing my performance reviews. One more bad quarter and I was done. T was 385. Now 660. Just got promoted. Career saved.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "KL",
      name: "Keith L., 43",
      rating: 5,
      title: "$6,000/year saved",
      review:
        "TRT clinic wanted $500/month. For life. That's $6,000/year forever. This is $600/year and I went from 375 to 645. Math was easy.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "RE",
      name: "Raymond E., 45",
      rating: 5,
      title: "No more excuses in the bedroom",
      review:
        "'I'm tired.' 'Long day.' 'Maybe tomorrow.' Every night for a year. T at 395. Now 670. No more excuses. No more disappointed wife.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "SY",
      name: "Scott Y., 36",
      rating: 5,
      title: "Youngest guy at the TRT clinic waiting room",
      review:
        "Walked into a TRT consultation. Looked around. Everyone was 60+. I was 36. Walked out. Found this. 405 → 695. Don't belong in that waiting room yet.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "DM",
      name: "Doug M., 42",
      rating: 5,
      title: "Endocrinologist wanted $450/month. I found a better way.",
      review:
        "Specialist visit. Blood work. Consultations. All leading to a $450/month TRT protocol. Tried this first. 385 → 650. Cancelled my follow-up.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "PZ",
      name: "Pete Z., 39",
      rating: 5,
      title: "'Normal' was ruining my life",
      review:
        "Normal sex drive? Gone. Normal energy? Gone. Normal focus? Gone. But my T at 395 was 'normal.' Now at 675. Finally feel actually normal.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "HR",
      name: "Hank R., 47",
      rating: 5,
      title: "Wife researched TRT. We both got scared.",
      review:
        "Testicular atrophy. Fertility shutdown. Lifetime dependency. Wife read it all. We agreed to try natural first. 360 → 605. Never looking back.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "OK",
      name: "Omar K., 40",
      rating: 5,
      title: "Two urologists. Same wrong answer.",
      review:
        "Both said 400 was fine. Both offered TRT as 'optional.' Neither mentioned natural optimization. Found it myself. 400 → 680. Doctors need to catch up.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "FC",
      name: "Frank C., 46",
      rating: 5,
      title: "Testosterone: 340 → 590. No prescription needed.",
      review:
        "Lowest T of anyone I know. Doctor immediately pushed TRT. Felt like a trap. 12 weeks of this: 590. Still making my own testosterone. Still free.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "IW",
      name: "Ian W., 38",
      rating: 5,
      title: "Finally sleeping through the night",
      review:
        "Waking up 3-4 times. Exhausted but wired. Doctor blamed anxiety. T was 380. Now 645. Sleep 7 hours straight. Energy all day. It was hormones.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "DH",
      name: "Darren H., 44",
      rating: 5,
      title: "Proved the skeptics wrong",
      review:
        "Friends laughed at 'mushroom coffee.' Said nothing beats TRT. 10 weeks later: 375 → 660. They're not laughing. They're asking for the link.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "VP",
      name: "Vince P., 41",
      rating: 5,
      title: "HR suggested I see a doctor. Glad I didn't listen to him.",
      review:
        "Performance slipping. Focus gone. HR noticed. Doctor said 405 was 'fine.' Would've put me on antidepressants. Fixed it myself: now 685. Promotion incoming.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "LT",
      name: "Lloyd T., 48",
      rating: 5,
      title: "48 and feeling 30",
      review:
        "Accepted decline as inevitable. Doctor confirmed it: 'You're 48, 365 is normal.' Bullshit. 12 weeks: 620. Playing basketball with my sons again.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "CJ",
      name: "Corey J., 37",
      rating: 5,
      title: "Girlfriend thought I was cheating",
      review:
        "Suddenly interested in sex again. More energy. Better mood. She got suspicious. Showed her my T went from 395 to 670. Now she's telling her friends' husbands.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "MB",
      name: "Martin B., 43",
      rating: 5,
      title: "TRT clinic 'guaranteed' results. So did this.",
      review:
        "Clinic wanted $500/month with a 'guarantee.' This was $50/month with same guarantee. 380 → 655. Saved $5,400/year. Same results. No needles.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "RA",
      name: "Ross A., 45",
      rating: 5,
      title: "Fired my doctor",
      review:
        "Told me for 3 years that 375 was normal. Three years of feeling like death. Found this. 375 → 640. Found a new doctor who actually listens.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "PN",
      name: "Phillip N., 40",
      rating: 5,
      title: "Dad strength is real now",
      review:
        "Couldn't keep up with my 8-year-old. Embarrassing. T was 390. Doctor shrugged. 10 weeks later at 660: teaching him to wrestle. Dad strength activated.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "AL",
      name: "Andy L., 42",
      rating: 5,
      title: "Mood swings gone",
      review:
        "Irritable. Snapping at everyone. Wife walking on eggshells. Doctor said 385 was fine. Now at 650. Calm. Patient. My family has me back.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "TF",
      name: "Terry F., 39",
      rating: 5,
      title: "Erectile dysfunction fixed without pills",
      review:
        "Doctor wanted to prescribe Viagra. I was 39. Demanded T test: 375. 'Normal.' Tried this. 8 weeks: 665. Don't need the blue pill. Fixed the root cause.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "NE",
      name: "Nate E., 44",
      rating: 5,
      title: "Bench press PR at 44",
      review:
        "Stalled at 225 for two years. Doctor said 380 was normal for my age. 12 weeks later at 645: hit 275. Age isn't the problem. 'Normal' T is.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "SG",
      name: "Stuart G., 46",
      rating: 5,
      title: "Insurance wanted 6 months of 'low' readings for TRT",
      review:
        "Had to test below 300 three times over 6 months. I was at 355. Suffering. Found this instead. 355 → 610. Don't need their permission anymore.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "BD",
      name: "Blake D., 38",
      rating: 5,
      title: "Clarity I haven't had since college",
      review:
        "Brain fog made me feel stupid. Forgetting names. Losing thoughts mid-sentence. T was 400. 'Normal.' Now 680. Mind is sharp. Memory is back. I'm me again.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "JS",
      name: "Jamal S., 41",
      rating: 5,
      title: "Doctor's ego couldn't handle being wrong",
      review:
        "Showed him my 390 → 665 transformation. Asked what I took. Told him. He got defensive. Said it was 'placebo.' Labs don't lie. Found a better doctor.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "KR",
      name: "Kenny R., 47",
      rating: 5,
      title: "Wife bought me a second container",
      review:
        "She saw the change first. Energy. Confidence. Bedroom performance. Before I could reorder, she already had. 365 → 620. She's invested in my success.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "CV",
      name: "Craig V., 40",
      rating: 5,
      title: "No more 'low T' Google searches at 2 AM",
      review:
        "Spent years researching. TRT forums. Testosterone clinics. Side effects. Alternatives. Finally found one that works. 405 → 675. Search is over.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "MY",
      name: "Mitchell Y., 43",
      rating: 5,
      title: "Testosterone: 370 → 660. Zero side effects.",
      review:
        "TRT side effects terrified me. Acne. Mood swings. Fertility issues. This had none. Just results. 370 → 660. Clean optimization. No downsides.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "BO",
      name: "Barry O., 45",
      rating: 5,
      title: "Finally understood why I felt 'off'",
      review:
        "Something was wrong. Couldn't explain it. Doctor couldn't find it. T came back 385. 'Normal.' It wasn't. 10 weeks: 640. Finally feel right again.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "DM",
      name: "Drew M., 36",
      rating: 5,
      title: "TRT at 36 felt like giving up",
      review:
        "Too young to surrender my balls to pharmaceuticals. 395 felt low. Doctor disagreed. Proved him wrong: 395 → 700. Natural production intact. Victory.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
    {
      avatar: "CH",
      name: "Carl H., 44",
      rating: 5,
      title: "Wish I found this 5 years ago",
      review:
        "Five years of feeling like garbage. Five years of doctors saying 'normal.' Five years wasted. 380 → 655 in 8 weeks. Don't wait like I did.",
      timeAgo: "2 months ago",
      wouldRecommend: true,
      recommendIcon: recommendIcon1,
    },
  ];

  return (
    <section
      className={`py-12 md:py-16 lg:py-20 px-4 ${className} bg-gradient-to-br from-[#C49A43]/8 via-transparent to-[#C49A43]/5`}
      style={{
        backgroundImage: `url(${bgBalls})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Main Heading */}
        <div className="text-center mb-12">
          <h2 className="text-[28px] md:text-3xl lg:text-4xl font-bold leading-tight mb-8 text-white">
            Real Men. Real Results. Real Testimonials.
          </h2>

          {/* Statistics Cards */}
          {/* Statistics Cards */}
          <div className="flex flex-col items-center justify-center gap-8 max-w-5xl mx-auto">
            {/* Rating Score */}
            <div className="flex items-center gap-4">
              <div className="bg-white border-2 border-[#C49A43] rounded-lg px-6 py-4 shadow-sm">
                <span className="text-[#C49A43] text-3xl font-bold">4.9</span>
              </div>

              {/* Stars and Review Count */}
              <div className="flex flex-col text-left">
                <div className="flex gap-1 mb-1">
                  <StarRating rating={5} />
                </div>
                <p className="text-white text-sm font-semibold">
                  <strong>4.9 out of 5</strong> — Based on 10,000+ Verified
                  Reviews
                </p>
              </div>
            </div>

            {/* Community Statistics Grid */}
            <div className="w-full mt-4">
              <h3 className="text-white text-xl md:text-2xl font-bold text-center mb-8">
                Community Statistics At A Glance
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {[
                  {
                    percent: "50,000+",
                    text: "men have transformed their hormones",
                  },
                  {
                    percent: "32%",
                    text: "average testosterone increase in 3 weeks",
                  },
                  {
                    percent: "94%",
                    text: "report all-day energy without crashes",
                  },
                  {
                    percent: "91%",
                    text: "report improved relationship satisfaction",
                  },
                  {
                    percent: "89%",
                    text: "say they'll NEVER return to regular coffee",
                  },
                  {
                    percent: "87%",
                    text: "report better gym performance and recovery",
                  },
                  {
                    percent: "92%",
                    text: "report eliminated brain fog",
                  },
                  {
                    percent: "85%",
                    text: "report improved sleep quality",
                  },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 flex flex-col items-center text-center hover:bg-white/20 transition-all duration-300"
                  >
                    <span className="text-3xl mb-3 font-bold text-[#C49A43]">
                      {stat.percent}
                    </span>
                    <p className="text-white text-sm font-medium leading-relaxed">
                      {stat.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 space-y-4">
          {reviews.slice(0, visibleCount).map((review, index) => (
            <React.Fragment key={index}>
              <ReviewCard {...review} />
            </React.Fragment>
          ))}
        </div>

        {visibleCount < reviews.length && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() =>
                setVisibleCount((prev) => Math.min(prev + 5, reviews.length))
              }
              className="px-6 py-3 rounded-full bg-gradient-to-r from-[#C49A43] to-[#e9aa2d] text-white font-bold text-sm md:text-base transition-all duration-300 hover:scale-105 active:scale-95"
            >
              See More Reviews
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ReviewsShowcaseSection;
