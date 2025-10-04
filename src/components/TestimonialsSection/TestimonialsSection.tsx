import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import LazyVideo from "../LazyVideo/LazyVideo";
import { Star } from "lucide-react";
// Import assets
import verifiedIcon from "@/assets/images/icons/verify-green.svg";
import reviewVideo1 from "../../assets/videos/reviews/Review01.webm";
import reviewVideo2 from "../../assets/videos/reviews/Review02.webm";
import reviewVideo3 from "../../assets/videos/reviews/Review03.webm";

interface Testimonial {
  id: string;
  name: string;
  rating: number;
  title: string;
  content: string;
  category: string;
}

interface TabButton {
  id: string;
  label: string;
  active: boolean;
}

interface CustomerReviewVideo {
  id: string;
  src: string;
  label: string;
  indicatorColor?: string;
}

const customerReviewVideos: CustomerReviewVideo[] = [
  {
    id: "review-1",
    src: reviewVideo1,
    label: "Customer Review 1",
  },
  {
    id: "review-2",
    src: reviewVideo2,
    label: "Customer Review 2",
    indicatorColor: "#0d3063",
  },
  {
    id: "review-3",
    src: reviewVideo3,
    label: "Customer Review 3",
    indicatorColor: "#d9d9d9",
  },
];

interface VideoReviewModalProps {
  video: CustomerReviewVideo;
  onClose: () => void;
}

const VideoReviewModal: React.FC<VideoReviewModalProps> = ({
  video,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/85 px-4">
      <button
        type="button"
        className="absolute top-6 right-6 text-white text-2xl font-bold"
        aria-label="Fechar vídeo"
        onClick={onClose}
      >
        ×
      </button>

      <div className="w-full max-w-[420px] md:max-w-[560px]">
        <video
          src={video.src}
          controls
          autoPlay
          className="w-full h-auto rounded-xl bg-black"
        >
          Your browser does not support the video tag.
        </video>
      </div>
    </div>,
    document.body
  );
};

const TestimonialsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState("taste");
  const [activeVideo, setActiveVideo] = useState<CustomerReviewVideo | null>(
    null
  );

  const openVideoModal = (video: CustomerReviewVideo) => {
    setActiveVideo(video);
  };

  const closeVideoModal = () => {
    setActiveVideo(null);
  };

  const tabs: TabButton[] = [
    { id: "taste", label: "Taste", active: activeTab === "taste" },
    { id: "value", label: "Value", active: activeTab === "value" },
    { id: "vs-others", label: "vs. Others", active: activeTab === "vs-others" },
    { id: "benefits", label: "Benefits", active: activeTab === "benefits" },
    {
      id: "ingredients",
      label: "Ingredients",
      active: activeTab === "ingredients",
    },
    {
      id: "convenience",
      label: "Convenience",
      active: activeTab === "convenience",
    },
  ];

  const handleVideoKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>,
    video: CustomerReviewVideo
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openVideoModal(video);
    }
  };

  const testimonials: Testimonial[] = [
    // TASTE
    {
      id: "1",
      name: "Sarah M.",
      rating: 5,
      title: "Tastes Like A Tropical Vacation",
      content:
        "The flavor is incredible - like a mini getaway every morning. And it actually works! I'm not constantly thinking about food anymore.",
      category: "taste",
    },
    {
      id: "2",
      name: "Jennifer K.",
      rating: 5,
      title: "Refreshing Flavor That Beats Any Smoothie",
      content:
        "Light, tropical taste that isn't too sweet or artificial. Makes my morning routine something I look forward to every day.",
      category: "taste",
    },
    {
      id: "3",
      name: "Maria L.",
      rating: 5,
      title: "SO Much Better Than Diet Shakes",
      content:
        "No chalky aftertaste, just a smooth tropical flavor that keeps me satisfied. The best craving-control drink I've tried.",
      category: "taste",
    },
    // VALUE
    {
      id: "4",
      name: "Lisa R.",
      rating: 5,
      title: "Premium Results Without the Premium Price",
      content:
        "Bom Dia GLP-1 feels like a luxury product but costs a fraction of GLP-1 injections.",
      category: "value",
    },
    {
      id: "5",
      name: "Amanda T.",
      rating: 5,
      title: "Way Cheaper Than Ozempic and No Side Effects",
      content:
        "I get the same feeling of appetite control without the $1000/month price tag or nausea.",
      category: "value",
    },
    {
      id: "6",
      name: "Rachel P.",
      rating: 5,
      title: "Under $2 a day and feel the difference",
      content:
        "Bom Dia GLP-1 saves me money on groceries because I'm not constantly snacking.",
      category: "value",
    },
    // VS. OTHERS
    {
      id: "7",
      name: "Nicole H.",
      rating: 5,
      title: "Better Than Every Diet Product I Tried",
      content:
        "Unlike the stimulant-loaded pills or artificial shakes, Bom Dia GLP-1 actually addresses the root cause.",
      category: "vs-others",
    },
    {
      id: "8",
      name: "Kelly W.",
      rating: 5,
      title: "Better Than Expensive Injections",
      content:
        "Bom Dia GLP-1 gives me natural appetite control without the scary side effects of synthetic hormones.",
      category: "vs-others",
    },
    {
      id: "9",
      name: "Michelle D.",
      rating: 5,
      title: "The Only One With Real Brazilian Superfoods",
      content:
        "Why do all other weight loss products use artificial ingredients when nature has the answer?",
      category: "vs-others",
    },
    // BENEFITS
    {
      id: "10",
      name: "Jessica C.",
      rating: 5,
      title: "More Control and Energy Throughout My Day",
      content:
        "I feel in charge of my food choices instead of controlled by cravings.",
      category: "benefits",
    },
    {
      id: "11",
      name: "Lauren B.",
      rating: 5,
      title: "Best Way to Start My Morning Routine",
      content:
        "Bom Dia GLP-1 is the first thing I drink each day. Sets me up for success.",
      category: "benefits",
    },
    {
      id: "12",
      name: "Stephanie F.",
      rating: 5,
      title: "My Go-To for Hormonal Craving Control",
      content:
        "A serving of Bom Dia GLP-1 during PMS keeps me from emotional eating.",
      category: "benefits",
    },
    // INGREDIENTS
    {
      id: "13",
      name: "Melissa G.",
      rating: 5,
      title: "Clean Formula Without All the Artificial Junk",
      content:
        "Real Brazilian superfoods, zero sugar, and no stimulants that make you jittery.",
      category: "ingredients",
    },
    {
      id: "14",
      name: "Christina S.",
      rating: 5,
      title: "Way Healthier Than Synthetic Alternatives",
      content:
        "Didn't realize how many chemicals are in most weight loss products until I found this.",
      category: "ingredients",
    },
    {
      id: "15",
      name: "Danielle M.",
      rating: 5,
      title: "Natural GLP-1 Boost Without Side Effects",
      content:
        "Most appetite suppressants are loaded with stimulants. Bom Dia GLP-1 works naturally.",
      category: "ingredients",
    },
    // CONVENIENCE
    {
      id: "16",
      name: "Ashley L.",
      rating: 5,
      title: "Easy to Mix, Perfect for Busy Mornings",
      content:
        "One scoop in water and I'm set for the day. Fits perfectly into my routine.",
      category: "convenience",
    },
    {
      id: "17",
      name: "Brittany K.",
      rating: 5,
      title: "Perfect for Travel, Work, and Busy Days",
      content:
        "I always keep a container at my office. Whether I'm stressed or tempted, it helps.",
      category: "convenience",
    },
    {
      id: "18",
      name: "Samantha J.",
      rating: 5,
      title: "Always Have One Ready for Craving Emergencies",
      content:
        "I keep Bom Dia GLP-1 handy so I never have to rely on willpower alone.",
      category: "convenience",
    },
  ];

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      const isFilled = i < rating;
      stars.push(
        <Star
          key={i}
          aria-hidden="true"
          className="w-[15px] h-[14px]"
          stroke={isFilled ? "#F89500" : "#cccccc"}
          fill={isFilled ? "#F89500" : "none"}
          strokeWidth={isFilled ? 1.2 : 1.6}
        />
      );
    }
    return stars;
  };

  const filteredTestimonials = testimonials.filter(
    (testimonial) => testimonial.category === activeTab
  );

  return (
    <section className="bg-white py-11 px-4">
      <div className="max-w-[1100px] mx-auto">
        {/* Main Heading */}
        <h2 className="text-[#125642] font-bold text-[32px] lg:text-[41px] leading-[1.3] text-center mb-4 font-inter mx-auto">
          Join 12,000+ Other Women Who Have
          <br />
          Changed Their Lives With Bom Dia GLP-1
        </h2>

        {/* Tab Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 items-center justify-center gap-2 mb-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 rounded-[46px] border font-bold text-[15px] font-inter whitespace-nowrap transition-colors ${
                tab.active
                  ? "bg-[#34ff19]/10 text-[#125642] border-[#125642]"
                  : "bg-white text-[#125642] border-[#cccccc] hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
          {filteredTestimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-[#fafafa] border border-[#cccccc] rounded-xl p-4"
            >
              {/* Header with name, stars, and verified badge */}
              <div className="flex items-start justify-between border-b border-[#cccccc] pb-2 mb-3 flex-col sm:flex-row">
                <div className="flex items-center gap-2">
                  <span className="text-[#444444] font-poppins text-[15px] font-medium truncate">
                    {testimonial.name}
                  </span>
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${testimonial.rating} de 5 estrelas`}
                    role="img"
                  >
                    {renderStars(testimonial.rating)}
                  </div>
                </div>

                <div className="flex items-center bg-[#1da37214] border border-[#1da372] rounded-xl px-2">
                  <div className="w-3 h-3 mr-1 flex items-center justify-center">
                    <img
                      src={verifiedIcon}
                      alt="verified"
                      className="w-3 h-3"
                    />
                  </div>
                  <span className="text-[#21a600] font-poppins text-[12px] sm:text-sm font-medium">
                    Verified Buyer
                  </span>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-[#444444] font-inter text-sm font-bold mb-2">
                {testimonial.title}
              </h3>

              {/* Content */}
              <p className="text-[#444444] font-inter text-sm leading-[21px]">
                {testimonial.content}
              </p>
            </div>
          ))}
        </div>

        {/* Customer Video Reviews */}
        <div className="flex items-start justify-start lg:justify-center gap-3 lg:gap-4 overflow-x-auto pb-2">
          {customerReviewVideos.map((video) => (
            <div
              key={video.id}
              className={`flex-shrink-0 ${
                video.indicatorColor ? "flex flex-col gap-5" : ""
              }`}
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => openVideoModal(video)}
                onKeyDown={(event) => handleVideoKeyDown(event, video)}
                aria-label={`Assistir ${video.label}`}
                className="relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1da372]"
              >
                <LazyVideo
                  src={video.src}
                  playsInline
                  muted
                  loop
                  autoPlay
                  preloadStrategy="metadata"
                  className="w-[220px] h-[340px] sm:w-[240px] sm:h-[360px] lg:w-[265px] lg:h-[397px] rounded-[10px] object-cover bg-black"
                  title={video.label}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black/60 transition hover:bg-black/75">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-6 w-6 text-white ml-1"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              {video.indicatorColor && (
                <div className="flex justify-center">
                  <div
                    className="w-2 h-2 rounded-[4px]"
                    style={{ backgroundColor: video.indicatorColor }}
                  ></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {activeVideo && (
          <VideoReviewModal video={activeVideo} onClose={closeVideoModal} />
        )}
      </div>
    </section>
  );
};

export default TestimonialsSection;
