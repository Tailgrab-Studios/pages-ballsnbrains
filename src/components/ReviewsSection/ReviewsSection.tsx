import React, { useState, useEffect } from "react";

// Reviews para usar (Já importados)

//import review1 from "../../assets/images/reviews/review1.webp";
//import review5 from "../../assets/images/reviews/review5.webp";
//import review6 from "../../assets/images/reviews/review6.webp";
//import review7 from "../../assets/images/reviews/review7.webp";
//import review8 from "../../assets/images/reviews/review8.webp";
//import review9 from "../../assets/images/reviews/review9.webp";
//import review10 from "../../assets/images/reviews/review10.webp";
//import review11 from "../../assets/images/reviews/review11.webp";
//import review12 from "../../assets/images/reviews/review12.webp";
//import review13 from "../../assets/images/reviews/review13.webp";
//import review14 from "../../assets/images/reviews/review14.webp";
//import review15 from "../../assets/images/reviews/review15.webp";
//import review16 from "../../assets/images/reviews/review16.webp";
//import review17 from "../../assets/images/reviews/review17.webp";
//import review18 from "../../assets/images/reviews/review18.webp";
//import review19 from "../../assets/images/reviews/review19.webp";
//import review20 from "../../assets/images/reviews/review20.webp";
//import review22 from "../../assets/images/reviews/review22.webp";
//import review29 from "../../assets/images/reviews/review29.webp";
//import review35 from "../../assets/images/reviews/review35.webp";

// Reviews para usar (Já importados)

//import reviews1 from "/src/assets/images/reviews/reviews1.webp";
//import reviews2 from "/src/assets/images/reviews/reviews2.webp";
//import reviews3 from "/src/assets/images/reviews/reviews3.webp";
import reviews5 from "/src/assets/images/reviews/reviews5.webp";
import reviews6 from "/src/assets/images/reviews/reviews6.webp";
import reviews7 from "/src/assets/images/reviews/reviews7.webp";
import reviews8 from "/src/assets/images/reviews/reviews8.webp";
import reviews9 from "/src/assets/images/reviews/reviews9.webp";
import reviews10 from "/src/assets/images/reviews/reviews10.webp";
import reviews11 from "/src/assets/images/reviews/reviews11.webp";
import reviews12 from "/src/assets/images/reviews/reviews12.webp";
import reviews13 from "/src/assets/images/reviews/reviews13.webp";
import reviews14 from "/src/assets/images/reviews/reviews14.webp";
//import reviews15 from "/src/assets/images/reviews/reviews15.webp";
//import reviews16 from "/src/assets/images/reviews/reviews16.webp";
//import reviews17 from "/src/assets/images/reviews/reviews17.webp";
//import reviews18 from "/src/assets/images/reviews/reviews18.webp";
//import reviews19 from "/src/assets/images/reviews/reviews19.webp";

import euaFlag from "../../assets/images/icons/eua-flag.png";

// TypeScript interfaces
interface Review {
  id: number;
  name: string;
  country: string;
  date: string;
  rating: number;
  title: string;
  text: string;
  photo?: string;
  verified: boolean;
  helpful: number;
  hasPhoto: boolean;
}

interface RatingBreakdown {
  rating: number;
  count: number;
  percentage: number;
}

// Mock data for reviews
const mockReviews: Review[] = [
  {
    id: 1,
    name: "Kathryn H.",
    country: "United States",
    date: "08/19/2025",
    rating: 5,
    title: "Finally not hungry all the time! 🤩",
    text: `I've been using Bom Dia GLP-1 for about a month now and I can see a huge difference in my hunger and food cravings… I will definitely continue ordering this every month.. Thank you Hello Ipanema!`,
    photo: reviews11,
    verified: true,
    helpful: 0,
    hasPhoto: true,
  },
  {
    id: 2,
    name: "Summer W.",
    country: "United States",
    date: "08/18/2025",
    rating: 5,
    title: "My appetite is finally under control!",
    text: `I have been using this product for only a month and I already feel like I have normal hunger signals again. I have sustained energy and way less food noise throughout the day. I haven't lost weight yet but I'm eating significantly less without feeling deprived or using willpower. I am excited to see what month 2 brings!`,
    photo: reviews12,
    verified: true,
    helpful: 12,
    hasPhoto: true,
  },
  {
    id: 3,
    name: "Carmie G.",
    country: "United States",
    date: "08/17/2025",
    rating: 4,
    title: "Hello Ipanema",
    text: "I experienced a real change in my appetite control and energy levels throughout the day. And the tropical flavor is actually pleasant...",
    photo: reviews13,
    verified: true,
    helpful: 8,
    hasPhoto: true,
  },
  {
    id: 4,
    name: "Krystal F.",
    country: "United States",
    date: "08/16/2025",
    rating: 5,
    title: "Month 1",
    text: `I am currently finishing up my first month of using Bom Dia GLP-1 and I have been so much more in control of my appetite and cravings. I'm excited to see what the next few months bring!`,
    photo: reviews14,
    verified: true,
    helpful: 15,
    hasPhoto: true,
  },
  {
    id: 5,
    name: "Maria S.",
    country: "United States",
    date: "08/15/2025",
    rating: 5,
    title: "Amazing results!",
    text: "This product has changed my relationship with food completely. I no longer have those intense cravings that used to derail my healthy eating habits.",
    verified: true,
    helpful: 7,
    hasPhoto: false,
  },
  {
    id: 6,
    name: "Jennifer L.",
    country: "United States",
    date: "08/14/2025",
    rating: 4,
    title: "Great product",
    text: "I've been using this for 3 weeks and already notice a difference in my appetite. The taste is pleasant and it mixes well.",
    verified: true,
    helpful: 3,
    hasPhoto: false,
  },
];

// Gallery photos
const galleryPhotos = [
  reviews10,
  reviews5,
  reviews6,
  reviews7,
  reviews8,
  reviews9,
];

const ReviewsSection: React.FC = () => {
  const [displayedReviews, setDisplayedReviews] = useState<Review[]>([]);
  const [reviewsToShow, setReviewsToShow] = useState(3);
  const [sortFilter, setSortFilter] = useState("most-recent");
  const [photoFilter, setPhotoFilter] = useState("all");
  const [helpfulVotes, setHelpfulVotes] = useState<{
    [key: number]: "yes" | "no" | null;
  }>({});

  // Calculate rating breakdown
  const ratingBreakdown: RatingBreakdown[] = [
    { rating: 5, count: 9317, percentage: 75 },
    { rating: 4, count: 781, percentage: 6 },
    { rating: 3, count: 795, percentage: 6 },
    { rating: 2, count: 551, percentage: 4 },
    { rating: 1, count: 907, percentage: 7 },
  ];

  const totalReviews = 12351;
  const averageRating = 4.4;

  // Filter and sort reviews
  useEffect(() => {
    let filteredReviews = [...mockReviews];

    // Apply photo filter
    if (photoFilter === "with-photos") {
      filteredReviews = filteredReviews.filter((review) => review.hasPhoto);
    }

    // Apply sorting
    switch (sortFilter) {
      case "highest-rating":
        filteredReviews.sort((a, b) => b.rating - a.rating);
        break;
      case "lowest-rating":
        filteredReviews.sort((a, b) => a.rating - b.rating);
        break;
      case "most-helpful":
        filteredReviews.sort((a, b) => b.helpful - a.helpful);
        break;
      case "most-recent":
      default:
        filteredReviews.sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        break;
    }

    setDisplayedReviews(filteredReviews.slice(0, reviewsToShow));
  }, [sortFilter, photoFilter, reviewsToShow]);

  const loadMoreReviews = () => {
    setReviewsToShow((prev) => prev + 6);
  };

  const handleHelpfulVote = (reviewId: number, voteType: "yes" | "no") => {
    setHelpfulVotes((prev) => ({
      ...prev,
      [reviewId]: prev[reviewId] === voteType ? null : voteType,
    }));
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`text-[20px] ${
          index < rating ? "text-yellow-400" : "text-gray-300"
        }`}
      >
        ★
      </span>
    ));
  };

  const renderReview = (review: Review) => (
    <div
      key={review.id}
      className="bg-white rounded-lg p-6 border border-gray-200 mb-4"
    >
      <div className="flex flex-col items-start justify-between mb-4 sm:flex-row">
        <div className="flex items-center gap-3">
          <div className="flex flex-col gap-[8px] sm:gap-0">
            <div className="flex flex-row items-center">
              <div className="font-semibold text-gray-900">{review.name}</div>
              <span className="bg-[#4CAF50] text-white px-[8px] py-[2px] rounded-full text-[11px] ml-[8px] font-semibold">
                Verified Buyer
              </span>
            </div>
            <div className="flex flex-row items-center gap-[6px]">
              <img
                src={euaFlag}
                alt="Flag of United States"
                className="w-[12px] h-[12px]"
              />
              <div className="text-sm text-gray-500">{review.country}</div>
            </div>
            <div className="sm:hidden text-start">
              <div className="text-sm text-black font-bold">{review.date}</div>
            </div>
            <div className="flex gap-1 mb-1 mt-[12px] sm:mt-[16px]">
              {renderStars(review.rating)}
            </div>
          </div>
        </div>
        <div className="hidden sm:flex text-right">
          <div className="text-sm text-black font-bold">{review.date}</div>
        </div>
      </div>

      <h3 className="font-semibold text-lg mb-2 text-[#639D3D]">
        {review.title}
      </h3>
      <p className="text-gray-700 mb-4">{review.text}</p>

      {review.photo && (
        <div className="mb-4">
          <img
            src={review.photo}
            alt="Review photo"
            className="w-[152px] h-[100px] object-cover rounded-lg"
          />
        </div>
      )}

      <div className="flex flex-col items-start justify-between text-sm text-gray-500 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <button className="text-gray-500 border border-gray-300 px-[16px] py-[8px] rounded-[6px] hover:bg-gray-50 transition-colors">
            Share
          </button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-600">Was this helpful?</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => handleHelpfulVote(review.id, "yes")}
              className={`flex items-center gap-1 px-2 py-1 rounded text-sm transition-colors ${
                helpfulVotes[review.id] === "yes"
                  ? "bg-green-100 text-green-700 border border-green-300"
                  : "text-gray-500 hover:text-green-600 hover:bg-green-50"
              }`}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
              </svg>
              {helpfulVotes[review.id] === "yes"
                ? review.helpful + 1
                : review.helpful}
            </button>
            <button
              onClick={() => handleHelpfulVote(review.id, "no")}
              className={`flex items-center gap-1 px-2 py-1 rounded text-sm transition-colors ${
                helpfulVotes[review.id] === "no"
                  ? "bg-red-100 text-red-700 border border-red-300"
                  : "text-gray-500 hover:text-red-600 hover:bg-red-50"
              }`}
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 20 20"
                style={{ transform: "rotate(180deg)" }}
              >
                <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
              </svg>
              0
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-15 px-5 bg-gray-50 font-inter">
      <div className="max-w-6xl mx-auto">
        {/* Reviews Header */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-10 gap-5">
          {/* Overall Rating */}
          <div className="w-full">
            <div className="flex items-center gap-5 mb-5">
              <div className="text-center">
                <div className="text-5xl font-bold text-[#639D3D] leading-none">
                  {averageRating}
                </div>
                <div className="flex gap-1 my-2">
                  {renderStars(Math.floor(averageRating))}
                </div>
                <div className="text-base text-gray-600 mt-2">
                  {totalReviews.toLocaleString()} Reviews
                </div>
              </div>

              {/* Rating Breakdown */}
              <div className="flex-1">
                {ratingBreakdown.map((item) => (
                  <div
                    key={item.rating}
                    className="flex items-center gap-3 mb-2"
                  >
                    <span className="text-sm text-gray-600 min-w-[30px]">
                      {item.rating}
                    </span>
                    <div className="flex-1 h-2 bg-gray-200 rounded overflow-hidden">
                      <div
                        className="h-full bg-yellow-400"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 min-w-[50px]">
                      {item.count.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Photo Gallery */}
          <div className="w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-[#639D3D]">
                Photos from Reviews
              </h3>
              <select
                value={photoFilter}
                onChange={(e) => setPhotoFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md bg-white text-sm"
              >
                <option value="all">All Photos</option>
                <option value="with-photos">With Photos</option>
              </select>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
              {galleryPhotos.map((photo, index) => (
                <div
                  key={index}
                  className="aspect-square rounded-lg overflow-hidden cursor-pointer transition-transform hover:scale-105"
                >
                  <img
                    src={photo}
                    alt="Review photo"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Navigation */}
        <div className="border-b-2 border-gray-200 mb-8">
          <div className="flex">
            <button className="px-6 py-4 bg-none border-b-3 border-[#639D3D] text-[#639D3D] font-semibold text-base cursor-pointer">
              Reviews
              <span className="bg-[#639D3D] text-white px-2 py-1 rounded-xl text-xs ml-2">
                {totalReviews.toLocaleString()}
              </span>
            </button>
          </div>
        </div>

        {/* Reviews Controls */}
        <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
          <div className="flex gap-4 items-center w-full">
            <select
              value={sortFilter}
              onChange={(e) => setSortFilter(e.target.value)}
              className="flex px-3 py-2 border border-gray-300 rounded-md bg-white text-sm w-full max-w-[140px] sm:min-w-[150px]"
            >
              <option value="most-recent">Most Recent</option>
              <option value="highest-rating">Highest Rating</option>
              <option value="lowest-rating">Lowest Rating</option>
              <option value="most-helpful">Most Helpful</option>
            </select>
            <select
              value={photoFilter}
              onChange={(e) => setPhotoFilter(e.target.value)}
              className="flex px-3 py-2 border border-gray-300 rounded-md bg-white text-sm w-full max-w-[140px] sm:min-w-[120px]"
            >
              <option value="all">All Reviews</option>
              <option value="with-photos">With Photos</option>
            </select>
          </div>
        </div>

        {/* Reviews List */}
        <div className="mb-8">{displayedReviews.map(renderReview)}</div>

        {/* Load More Button */}
        {displayedReviews.length < mockReviews.length && (
          <div className="text-center">
            <button
              onClick={loadMoreReviews}
              className="px-8 py-4 bg-[#639D3D] text-white border-none rounded-lg text-base font-semibold cursor-pointer transition-colors hover:bg-green-700"
            >
              Load More Reviews
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ReviewsSection;
