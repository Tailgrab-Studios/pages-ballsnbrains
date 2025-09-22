import React from "react";
import { LazyVideo } from "../LazyVideo";
import gif1 from "../../assets/videos/Gif-1.webm";
import gif2 from "../../assets/videos/Gif-2.webm";
import gif3 from "../../assets/videos/Gif-3.webm";

interface VideoStepProps {
  stepNumber: number;
  videoSrc: string;
  title: string;
  subtitle?: string;
}

const VideoStep: React.FC<VideoStepProps> = ({
  stepNumber,
  videoSrc,
  title,
  subtitle,
}) => {
  return (
    <article className="relative w-full text-center flex flex-col gap-4 sm:gap-6 justify-center items-center mr-0 sm:mr-2.5 max-sm:mt-[30px]">
      <div
        className="mb-[20px] max-sm:absolute max-sm:-top-[20px] relative z-10 w-[50px] h-[50px] sm:w-[60px] sm:h-[60px] md:w-[70px] md:h-[70px] text-[24px] sm:text-[30px] border-[5px] sm:border-[8px] md:border-[10px] text-white font-bold flex items-center justify-center rounded-full"
        style={{
          backgroundColor: "#50723a",
          borderColor: "#639d3d",
        }}
        aria-label={`Step ${stepNumber}`}
      >
        {stepNumber}
      </div>

      <LazyVideo
        className="w-full border-4 md:border-[5px] rounded-3xl shadow-lg max-w-[305px] sm:max-w-[350px] object-cover sm:h-[484px]"
        style={{ borderColor: "#639d3d" }}
        src={videoSrc}
        autoPlay
        loop
        muted
        playsInline
        preloadStrategy="metadata"
        aria-label={`Step ${stepNumber}: ${title}`}
      />

      <div className="leading-[28px] text-[20px] sm:text-[21px] md:leading-[32px] md:text-[26px] font-extrabold mt-4">
        <p style={{ color: "black" }}>{title}</p>
      </div>

      {subtitle && (
        <div className="leading-[24px] text-[16px] md:leading-[26px] md:text-[17px] font-normal">
          <p>{subtitle}</p>
        </div>
      )}
    </article>
  );
};

const VideoSection: React.FC = () => {
  const steps = [
    {
      stepNumber: 1,
      videoSrc: gif1,
      title:
        "Add 1 Scoop Of The Tropical Powder Into A Glass Of Water – Your Daily Taste Of Ipanema Mornings.",
    },
    {
      stepNumber: 2,
      videoSrc: gif2,
      title:
        "Mix It Well Until Fully Dissolved - Smooth, Refreshing, And Ready To Go.",
    },
    {
      stepNumber: 3,
      videoSrc: gif3,
      title: "Drink It Down And Let Your Natural Glp-1 Do The Work.",
    },
  ];

  return (
    <section
      className="relative bg-white bg-no-repeat bg-center"
      id="how-to-use"
      style={{ backgroundColor: "#ffe5a5" }}
      aria-labelledby="how-to-use-title"
    >
      <div className="max-w-[1300px] mx-auto w-full px-[15px]">
        <div className="mx-auto text-center relative w-full py-8 md:py-16 flex flex-col gap-5">
          <header className="font-extrabold">
            <h2
              id="how-to-use-title"
              className="text-black text-[27px] md:text-[34px] lg:text-[52px]"
            >
              How To Use
            </h2>
          </header>

          <div className="relative mt-10 flex flex-wrap sm:flex-nowrap justify-between items-start max-sm:before:hidden before:absolute before:content-[''] before:top-[30px] before:md:top-[35px] before:left-[15%] before:w-[70%] before:h-[3px] before:border-dotted before:border-t-[4px] before:border-[#2f0147]">
            {steps.map((step, index) => (
              <VideoStep
                key={index}
                stepNumber={step.stepNumber}
                videoSrc={step.videoSrc}
                title={step.title}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
