import React, { useRef } from "react";
import { LazyImage } from "../LazyImage";
import { LazyVideo } from "../LazyVideo";
import check from "../../assets/images/icons/check-yellow.webp";
import video from "../../assets/videos/Video2.webm";

interface UVPItemProps {
  text: string;
  iconSrc?: string;
}

const UVPItem: React.FC<UVPItemProps> = ({ text, iconSrc }) => {
  return (
    <div className="w-auto" role="listitem">
      <div className="flex gap-[5px] sm:gap-[10px] items-center">
        {iconSrc && (
          <LazyImage
            src={iconSrc}
            alt={`${text} certification icon`}
            width={60}
            height={60}
            className="w-[15px] sm:w-[24px] h-auto"
          />
        )}
        <div className="tracking-normal text-[22px] md:text-[23px] leading-[32px] font-medium text-[#639d3d]">
          {text}
        </div>
      </div>
    </div>
  );
};

const FacilityVideoSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleVideoClick = () => {
    const video = videoRef.current;
    if (video) {
      if (video.paused) {
        video.muted = false;
        video.play();
      } else {
        video.pause();
      }
    }
  };

  const uvpItems = [
    { text: "GMP Certified" },
    { text: "Lab Tested" },
    { text: "USA Facility" },
  ];

  return (
    <>
      {/* Custom styles for video container - keeping complex border styles that are hard to replicate with Tailwind */}
      <style>{`
        .facility-video__container {
          background-size: 119%;
          background-position: 205% 138%;
          background-repeat: no-repeat;
          width: fit-content;
          border-top: 0;
          border-right: 120px solid transparent;
          border-left: 120px solid transparent;
          border-bottom: 54px solid transparent;
        }

        .facility-video__container video {
          min-height: 665px;
        }

        @media (max-width: 767px) {
          .facility-video__container {
            background-size: 116%;
            background-position: 204% 89%;
            border-right: 33px solid transparent;
            border-left: 33px solid transparent;
            border-bottom: 54px solid transparent;
          }

          .facility-video__container video {
            min-height: 518px;
          }
        }
      `}</style>

      <section
        className="video__section bg-white overflow-hidden py-[20px] sm:py-[40px]"
        aria-labelledby="facility-title"
      >
        <div className="video__wrapper flex items-center flex-col">
          <header className="video__title text-center my-[20px] text-[27px] leading-[34px] sm:text-[34px] sm:leading-[1.2] *:sm:tracking-[-0.01em] md:tracking-normal md:text-[52px] text-[#639d3d] font-bold z-[1] mb-[30px] md:mb-[60px]">
            <h2 id="facility-title" className="text-[#639d3d]">
              Hello Ipanema's <br className="sm:hidden" />
              State-Of-The-Art <br className="sm:hidden" />
              Facility in FL
            </h2>
          </header>

          <div className="facility-video__container">
            <div className="relative flex justify-center">
              <LazyVideo
                ref={videoRef}
                src={video}
                className="z-10 object-cover bg-white border-[5px] border-[#639d3d] rounded-full cursor-pointer w-[325px] sm:w-[350px] lg:w-[400px] max-h-[518px] sm:max-h-[577px] md:max-h-[666px] p-[25px]"
                loop
                autoPlay
                muted
                playsInline
                onClick={handleVideoClick}
                preloadStrategy="metadata"
                aria-label="Hello Ipanema facility tour video - click to play with sound"
              />
            </div>
          </div>

          <div
            className="w-full flex flex-col sm:flex-row justify-center items-center gap-[6px] sm:gap-[30px] md:gap-[40px]"
            role="list"
            aria-label="Facility certifications"
          >
            {uvpItems.map((item, index) => (
              <UVPItem key={index} text={item.text} iconSrc={check} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default FacilityVideoSection;
