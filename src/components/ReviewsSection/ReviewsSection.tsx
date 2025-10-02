import React, { useState, useEffect } from "react";
import LazyImage from "../LazyImage/LazyImage";

// Reviews para usar (Já importados)
import reviews001 from "/src/assets/images/reviews/reviews001.png?fit=inside&w=1080&h=1080&format=webp&quality=50&withoutEnlargement&imagetools";
import reviews002 from "/src/assets/images/reviews/reviews002.png?fit=inside&w=1080&h=1080&format=webp&quality=50&withoutEnlargement&imagetools";
import reviews003 from "/src/assets/images/reviews/reviews003.png?fit=inside&w=1080&h=1080&format=webp&quality=50&withoutEnlargement&imagetools";
import reviews004 from "/src/assets/images/reviews/reviews004.png?fit=inside&w=1080&h=1080&format=webp&quality=50&withoutEnlargement&imagetools";
import reviews005 from "/src/assets/images/reviews/reviews005.png?fit=inside&w=1080&h=1080&format=webp&quality=50&withoutEnlargement&imagetools";
import reviews5 from "/src/assets/images/reviews/reviews5.webp";
import reviews6 from "/src/assets/images/reviews/reviews6.webp";
import reviews7 from "/src/assets/images/reviews/reviews7.webp";
import reviews8 from "/src/assets/images/reviews/reviews8.webp";
import reviews9 from "/src/assets/images/reviews/reviews9.webp";
import reviews10 from "/src/assets/images/reviews/reviews10.webp";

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
    text: "I've been using Bom Dia GLP-1 for about a month now and I can see a huge difference in my hunger and food cravings… I will definitely continue ordering this every month.. Thank you Hello Ipanema!",
    photo: reviews001,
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
    text: "I have been using this product for only a month and I already feel like I have normal hunger signals again. I have sustained energy and way less food noise throughout the day. I haven't lost weight yet but I'm eating significantly less without feeling deprived or using willpower. I am excited to see what month 2 brings!",
    verified: true,
    helpful: 12,
    hasPhoto: false,
  },
  {
    id: 3,
    name: "Carmie G.",
    country: "United States",
    date: "08/17/2025",
    rating: 4,
    title: "Hello Ipanema",
    text: "I experienced a real change in my appetite control and energy levels throughout the day. And the tropical flavor is actually pleasant...",
    photo: reviews005,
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
    text: "I am currently finishing up my first month of using Bom Dia GLP-1 and I have been so much more in control of my eating choices and have achieved portion control without any restriction. I am happy with these changes and can't wait to continue!",
    verified: true,
    helpful: 15,
    hasPhoto: false,
  },
  {
    id: 5,
    name: "Rachel C.",
    country: "United States",
    date: "08/15/2025",
    rating: 4,
    title: "A month in and my hunger is manageable",
    text: "After a month of use, I've already seen dramatic improvement in my morning appetite control and afternoon energy stability. No more 3pm snack attacks or constant food thoughts! Already a huge success in my book!",
    verified: true,
    helpful: 6,
    hasPhoto: true,
    photo: reviews002,
  },
  {
    id: 6,
    name: "Roni W.",
    country: "United States",
    date: "08/14/2025",
    rating: 5,
    title: "Thank You for solving my constant hunger",
    text: "I have to say it's only been around 3 weeks but I am seriously amazed by the difference I already feel. I have struggled with appetite control and constant hunger most of my adult life and this helps me tremendously. I went through menopause 1.5 years ago and was absolutely miserable with the increased appetite and weight gain that came with it. I have had such relief from the constant hunger and my bloated belly is finally going down. I just want to thank you for creating something that actually works for natural appetite control and I am telling everybody! Can't wait to see what a full month brings! Thank you, I have never felt so in control of my hunger in 50 years!! Roni",
    verified: true,
    helpful: 20,
    hasPhoto: false,
  },
  {
    id: 7,
    name: "Jill B.",
    country: "United States",
    date: "08/13/2025",
    rating: 4,
    title: "REALLY works for appetite control!",
    text: "I don't know exactly how it works but my hunger is SO much more manageable since starting this. Like dramatically more controlled! I only take one scoop a day so the container lasts me a full month. I can take it on an empty stomach and it doesn't bother me at all. Love the tropical aroma when I open my jar - it's a pleasant way to start my day knowing my appetite will be under control.",
    verified: true,
    helpful: 4,
    hasPhoto: false,
  },
  {
    id: 8,
    name: "Danielle B.",
    country: "United States",
    date: "08/12/2025",
    rating: 5,
    title: "Do it - appetite control that actually works",
    text: "Love it! I definitely feel more in control of my eating than I have in years. It's only month one but my husband has noticed I'm not constantly snacking and my mood is more stable without the blood sugar roller coaster. Worth every penny for this level of natural appetite control!",
    verified: true,
    helpful: 18,
    hasPhoto: false,
  },
  {
    id: 9,
    name: "Ashley R.",
    country: "United States",
    date: "08/11/2025",
    rating: 4,
    title: "Flatter belly and natural appetite control!!!",
    text: "So far I am absolutely loving Bom Dia GLP-1 and the appetite control it provides! I have noticed that my tummy has gotten flatter within just the first month. I do have more sustained energy and my appetite has been naturally controlled which is fantastic because I'm trying to lose weight. I feel like I can trust my hunger signals again instead of fighting them constantly. I'm looking forward to what my second month brings..❤️❤️❤️\nI highly recommend it to any woman who's tired of being hungry all the time!",
    verified: true,
    helpful: 7,
    hasPhoto: true,
    photo: reviews003,
  },
  {
    id: 10,
    name: "Katie C.",
    country: "United States",
    date: "08/10/2025",
    rating: 5,
    title: "Amazing natural appetite control!!!",
    text: "I noticed a change within a few days of using it! The natural appetite control I have now is amazing - I finally feel like my satiety signals are working properly. It's helped me regulate my eating patterns and I feel satisfied with smaller portions! My stomach is getting less bloated and I feel like I can make food choices from a place of satisfaction instead of constant hunger. So far I love having my appetite under control naturally!!",
    verified: true,
    helpful: 25,
    hasPhoto: false,
  },
  {
    id: 11,
    name: "Madison L.",
    country: "United States",
    date: "9/19/2025",
    rating: 4,
    title: "Must have!",
    text: "I'm absolutely amazed by the results. My iron levels have improved dramatically and I feel so much better. This is definitely worth every penny.",
    verified: true,
    helpful: 20,
    hasPhoto: false,
  },
  {
    id: 12,
    name: "Abigail M.",
    country: "United States",
    date: "9/18/2025",
    rating: 5,
    title: "Top quality!",
    text: "After trying many supplements, I finally found one that actually works. The difference is remarkable and I feel healthier than ever.",
    verified: true,
    helpful: 27,
    hasPhoto: false,
  },
  {
    id: 13,
    name: "Elizabeth N.",
    country: "United States",
    date: "9/17/2025",
    rating: 4,
    title: "Excellent choice!",
    text: "The quality and effectiveness of this product is outstanding. I've experienced incredible improvements in my health and energy levels.",
    verified: true,
    helpful: 3,
    hasPhoto: true,
    photo: reviews004,
  },
  {
    id: 14,
    name: "Chloe O.",
    country: "United States",
    date: "9/16/2025",
    rating: 5,
    title: "Perfect supplement!",
    text: "This has completely transformed my daily life. I feel more energetic, focused, and healthy. Highly recommend to everyone!",
    verified: true,
    helpful: 4,
    hasPhoto: false,
  },
  {
    id: 15,
    name: "Natalie P.",
    country: "United States",
    date: "9/15/2025",
    rating: 4,
    title: "Great investment!",
    text: "I can't believe how much better I feel since starting this supplement. The results speak for themselves - amazing product!",
    verified: true,
    helpful: 12,
    hasPhoto: false,
  },
  {
    id: 16,
    name: "Grace Q.",
    country: "United States",
    date: "9/14/2025",
    rating: 5,
    title: "Love the results!",
    text: "This product exceeded all my expectations. The benefits are incredible and I feel like a new person. Worth every cent!",
    verified: true,
    helpful: 14,
    hasPhoto: false,
  },
  {
    id: 17,
    name: "Sophia R.",
    country: "United States",
    date: "9/13/2025",
    rating: 4,
    title: "Amazing benefits!",
    text: "I've been using this for several months now and the results are fantastic. My health has improved significantly.",
    verified: true,
    helpful: 4,
    hasPhoto: false,
  },
  {
    id: 18,
    name: "Alyssa S.",
    country: "United States",
    date: "9/12/2025",
    rating: 5,
    title: "Best decision!",
    text: "Outstanding quality and effectiveness. This product has made such a positive difference in my life. Highly recommend!",
    verified: true,
    helpful: 30,
    hasPhoto: false,
  },
  {
    id: 19,
    name: "Megan T.",
    country: "United States",
    date: "9/11/2025",
    rating: 4,
    title: "Incredible improvement!",
    text: "I'm so impressed with this supplement. The results are incredible and I feel healthier than I have in years.",
    verified: true,
    helpful: 21,
    hasPhoto: false,
  },
  {
    id: 20,
    name: "Emily A.",
    country: "United States",
    date: "9/10/2025",
    rating: 5,
    title: "Absolutely love it!",
    text: "This product has been a game-changer for my health. I've noticed significant improvements in my energy levels, mood, and overall well-being. The quality is outstanding!",
    verified: true,
    helpful: 21,
    hasPhoto: false,
  },
  {
    id: 21,
    name: "Jessica B.",
    country: "United States",
    date: "9/9/2025",
    rating: 4,
    title: "Best supplement ever!",
    text: "I'm absolutely amazed by the results. My iron levels have improved dramatically and I feel so much better. This is definitely worth every penny.",
    verified: true,
    helpful: 11,
    hasPhoto: false,
  },
  {
    id: 22,
    name: "Ashley C.",
    country: "United States",
    date: "9/8/2025",
    rating: 5,
    title: "Incredible results!",
    text: "After trying many supplements, I finally found one that actually works. The difference is remarkable and I feel healthier than ever.",
    verified: true,
    helpful: 13,
    hasPhoto: false,
  },
  {
    id: 23,
    name: "Sarah D.",
    country: "United States",
    date: "9/7/2025",
    rating: 4,
    title: "Highly recommend!",
    text: "The quality and effectiveness of this product is outstanding. I've experienced incredible improvements in my health and energy levels.",
    verified: true,
    helpful: 15,
    hasPhoto: false,
  },
  {
    id: 24,
    name: "Amanda E.",
    country: "United States",
    date: "9/6/2025",
    rating: 5,
    title: "Life changing product!",
    text: "This has completely transformed my daily life. I feel more energetic, focused, and healthy. Highly recommend to everyone!",
    verified: true,
    helpful: 9,
    hasPhoto: false,
  },
  {
    id: 25,
    name: "Brittany F.",
    country: "United States",
    date: "9/5/2025",
    rating: 4,
    title: "Amazing quality!",
    text: "I can't believe how much better I feel since starting this supplement. The results speak for themselves - amazing product!",
    verified: true,
    helpful: 24,
    hasPhoto: false,
  },
  {
    id: 26,
    name: "Hannah G.",
    country: "United States",
    date: "9/4/2025",
    rating: 5,
    title: "Exceeded expectations!",
    text: "This product exceeded all my expectations. The benefits are incredible and I feel like a new person. Worth every cent!",
    verified: true,
    helpful: 5,
    hasPhoto: false,
  },
  {
    id: 27,
    name: "Taylor H.",
    country: "United States",
    date: "9/3/2025",
    rating: 4,
    title: "Wonderful experience!",
    text: "I've been using this for several months now and the results are fantastic. My health has improved significantly.",
    verified: true,
    helpful: 13,
    hasPhoto: false,
  },
  {
    id: 28,
    name: "Lauren I.",
    country: "United States",
    date: "9/2/2025",
    rating: 5,
    title: "Outstanding results!",
    text: "Outstanding quality and effectiveness. This product has made such a positive difference in my life. Highly recommend!",
    verified: true,
    helpful: 1,
    hasPhoto: false,
  },
  {
    id: 29,
    name: "Samantha J.",
    country: "United States",
    date: "9/1/2025",
    rating: 4,
    title: "Fantastic product!",
    text: "I'm so impressed with this supplement. The results are incredible and I feel healthier than I have in years.",
    verified: true,
    helpful: 5,
    hasPhoto: false,
  },
  {
    id: 30,
    name: "Olivia K.",
    country: "United States",
    date: "8/31/2025",
    rating: 5,
    title: "Game changer!",
    text: "This product has been a game-changer for my health. I've noticed significant improvements in my energy levels, mood, and overall well-being. The quality is outstanding!",
    verified: true,
    helpful: 21,
    hasPhoto: false,
  },
  {
    id: 31,
    name: "Madison L.",
    country: "United States",
    date: "8/30/2025",
    rating: 4,
    title: "Must have!",
    text: "I'm absolutely amazed by the results. My iron levels have improved dramatically and I feel so much better. This is definitely worth every penny.",
    verified: true,
    helpful: 19,
    hasPhoto: false,
  },
  {
    id: 32,
    name: "Abigail M.",
    country: "United States",
    date: "8/29/2025",
    rating: 5,
    title: "Top quality!",
    text: "After trying many supplements, I finally found one that actually works. The difference is remarkable and I feel healthier than ever.",
    verified: true,
    helpful: 29,
    hasPhoto: false,
  },
  {
    id: 33,
    name: "Elizabeth N.",
    country: "United States",
    date: "8/28/2025",
    rating: 4,
    title: "Excellent choice!",
    text: "The quality and effectiveness of this product is outstanding. I've experienced incredible improvements in my health and energy levels.",
    verified: true,
    helpful: 26,
    hasPhoto: false,
  },
  {
    id: 34,
    name: "Chloe O.",
    country: "United States",
    date: "8/27/2025",
    rating: 5,
    title: "Perfect supplement!",
    text: "This has completely transformed my daily life. I feel more energetic, focused, and healthy. Highly recommend to everyone!",
    verified: true,
    helpful: 5,
    hasPhoto: false,
  },
  {
    id: 35,
    name: "Natalie P.",
    country: "United States",
    date: "8/26/2025",
    rating: 4,
    title: "Great investment!",
    text: "I can't believe how much better I feel since starting this supplement. The results speak for themselves - amazing product!",
    verified: true,
    helpful: 6,
    hasPhoto: false,
  },
  {
    id: 36,
    name: "Grace Q.",
    country: "United States",
    date: "8/25/2025",
    rating: 5,
    title: "Love the results!",
    text: "This product exceeded all my expectations. The benefits are incredible and I feel like a new person. Worth every cent!",
    verified: true,
    helpful: 7,
    hasPhoto: false,
  },
  {
    id: 37,
    name: "Sophia R.",
    country: "United States",
    date: "8/24/2025",
    rating: 4,
    title: "Amazing benefits!",
    text: "I've been using this for several months now and the results are fantastic. My health has improved significantly.",
    verified: true,
    helpful: 23,
    hasPhoto: false,
  },
  {
    id: 38,
    name: "Alyssa S.",
    country: "United States",
    date: "8/23/2025",
    rating: 5,
    title: "Best decision!",
    text: "Outstanding quality and effectiveness. This product has made such a positive difference in my life. Highly recommend!",
    verified: true,
    helpful: 12,
    hasPhoto: false,
  },
  {
    id: 39,
    name: "Megan T.",
    country: "United States",
    date: "8/22/2025",
    rating: 4,
    title: "Incredible improvement!",
    text: "I'm so impressed with this supplement. The results are incredible and I feel healthier than I have in years.",
    verified: true,
    helpful: 24,
    hasPhoto: false,
  },
  {
    id: 40,
    name: "Emily A.",
    country: "United States",
    date: "8/21/2025",
    rating: 5,
    title: "Absolutely love it!",
    text: "This product has been a game-changer for my health. I've noticed significant improvements in my energy levels, mood, and overall well-being. The quality is outstanding!",
    verified: true,
    helpful: 12,
    hasPhoto: false,
  },
  {
    id: 41,
    name: "Jessica B.",
    country: "United States",
    date: "8/20/2025",
    rating: 4,
    title: "Best supplement ever!",
    text: "I'm absolutely amazed by the results. My iron levels have improved dramatically and I feel so much better. This is definitely worth every penny.",
    verified: true,
    helpful: 15,
    hasPhoto: false,
  },
  {
    id: 42,
    name: "Ashley C.",
    country: "United States",
    date: "8/19/2025",
    rating: 5,
    title: "Incredible results!",
    text: "After trying many supplements, I finally found one that actually works. The difference is remarkable and I feel healthier than ever.",
    verified: true,
    helpful: 9,
    hasPhoto: false,
  },
  {
    id: 43,
    name: "Sarah D.",
    country: "United States",
    date: "8/18/2025",
    rating: 4,
    title: "Highly recommend!",
    text: "The quality and effectiveness of this product is outstanding. I've experienced incredible improvements in my health and energy levels.",
    verified: true,
    helpful: 27,
    hasPhoto: false,
  },
  {
    id: 44,
    name: "Amanda E.",
    country: "United States",
    date: "8/17/2025",
    rating: 5,
    title: "Life changing product!",
    text: "This has completely transformed my daily life. I feel more energetic, focused, and healthy. Highly recommend to everyone!",
    verified: true,
    helpful: 13,
    hasPhoto: false,
  },
  {
    id: 45,
    name: "Brittany F.",
    country: "United States",
    date: "8/16/2025",
    rating: 4,
    title: "Amazing quality!",
    text: "I can't believe how much better I feel since starting this supplement. The results speak for themselves - amazing product!",
    verified: true,
    helpful: 29,
    hasPhoto: false,
  },
  {
    id: 46,
    name: "Hannah G.",
    country: "United States",
    date: "8/15/2025",
    rating: 5,
    title: "Exceeded expectations!",
    text: "This product exceeded all my expectations. The benefits are incredible and I feel like a new person. Worth every cent!",
    verified: true,
    helpful: 26,
    hasPhoto: false,
  },
  {
    id: 47,
    name: "Taylor H.",
    country: "United States",
    date: "8/14/2025",
    rating: 4,
    title: "Wonderful experience!",
    text: "I've been using this for several months now and the results are fantastic. My health has improved significantly.",
    verified: true,
    helpful: 29,
    hasPhoto: false,
  },
  {
    id: 48,
    name: "Lauren I.",
    country: "United States",
    date: "8/13/2025",
    rating: 5,
    title: "Outstanding results!",
    text: "Outstanding quality and effectiveness. This product has made such a positive difference in my life. Highly recommend!",
    verified: true,
    helpful: 12,
    hasPhoto: false,
  },
  {
    id: 49,
    name: "Samantha J.",
    country: "United States",
    date: "8/12/2025",
    rating: 4,
    title: "Fantastic product!",
    text: "I'm so impressed with this supplement. The results are incredible and I feel healthier than I have in years.",
    verified: true,
    helpful: 3,
    hasPhoto: false,
  },
  {
    id: 50,
    name: "Olivia K.",
    country: "United States",
    date: "8/11/2025",
    rating: 5,
    title: "Game changer!",
    text: "This product has been a game-changer for my health. I've noticed significant improvements in my energy levels, mood, and overall well-being. The quality is outstanding!",
    verified: true,
    helpful: 2,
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
  const [sortFilter, setSortFilter] = useState("original-order");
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
  const averageRating = 4.7;

  // Filter and sort reviews
  useEffect(() => {
    let filteredReviews = [...mockReviews];

    // Apply photo filter
    if (photoFilter === "with-photos") {
      filteredReviews = filteredReviews.filter((review) => review.hasPhoto);
    }

    // Apply sorting
    switch (sortFilter) {
      case "original-order":
        // Keep the order defined in mockReviews
        break;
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
    <article
      key={review.id}
      className="bg-white rounded-lg p-6 border border-gray-200 mb-4"
      role="article"
      aria-labelledby={`review-title-${review.id}`}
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
              <LazyImage
                src={euaFlag}
                alt="Flag of United States"
                className="w-[12px] h-[12px]"
                width={512}
                height={512}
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

      <h3
        id={`review-title-${review.id}`}
        className="font-semibold text-lg mb-2 text-[#639D3D]"
      >
        {review.title}
      </h3>
      <p className="text-gray-700 mb-4">{review.text}</p>

      {review.photo && (
        <div className="mb-4">
          <LazyImage
            src={review.photo}
            alt={`Review photo from ${review.name}`}
            className="w-[152px] h-[100px] object-cover rounded-lg"
            width={512}
            height={341}
          />
        </div>
      )}

      <div className="flex flex-col items-start justify-between text-sm text-gray-500 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <button
            className="text-gray-500 border border-gray-300 px-[16px] py-[8px] rounded-[6px] hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#639d3d] focus:ring-offset-1"
            aria-label="Share this review"
          >
            Share
          </button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-600">Was this helpful?</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => handleHelpfulVote(review.id, "yes")}
              className={`flex items-center gap-1 px-2 py-1 rounded text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#639d3d] focus:ring-offset-1 ${
                helpfulVotes[review.id] === "yes"
                  ? "bg-green-100 text-green-700 border border-green-300"
                  : "text-gray-500 hover:text-green-600 hover:bg-green-50"
              }`}
              aria-label={`Mark this review as helpful (currently ${
                helpfulVotes[review.id] === "yes"
                  ? review.helpful + 1
                  : review.helpful
              } helpful votes)`}
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
              </svg>
              {helpfulVotes[review.id] === "yes"
                ? review.helpful + 1
                : review.helpful}
            </button>
            <button
              onClick={() => handleHelpfulVote(review.id, "no")}
              className={`flex items-center gap-1 px-2 py-1 rounded text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#639d3d] focus:ring-offset-1 ${
                helpfulVotes[review.id] === "no"
                  ? "bg-red-100 text-red-700 border border-red-300"
                  : "text-gray-500 hover:text-red-600 hover:bg-red-50"
              }`}
              aria-label="Mark this review as not helpful"
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 20 20"
                style={{ transform: "rotate(180deg)" }}
                aria-hidden="true"
              >
                <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
              </svg>
              0
            </button>
          </div>
        </div>
      </div>
    </article>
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
                className="px-3 py-2 border border-gray-300 rounded-md bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#639d3d] focus:border-[#639d3d]"
                aria-label="Filter photos by type"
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
                  <LazyImage
                    src={photo}
                    alt="Review photo"
                    className="w-full h-full object-cover"
                    width={512}
                    height={341}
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
              className="flex px-3 py-2 border border-gray-300 rounded-md bg-white text-sm w-full max-w-[140px] sm:min-w-[150px] focus:outline-none focus:ring-2 focus:ring-[#639d3d] focus:border-[#639d3d]"
              aria-label="Sort reviews by"
            >
              <option value="original-order">Default Order</option>
              <option value="most-recent">Most Recent</option>
              <option value="highest-rating">Highest Rating</option>
              <option value="lowest-rating">Lowest Rating</option>
              <option value="most-helpful">Most Helpful</option>
            </select>
            <label htmlFor="photo-filter-reviews" className="sr-only">
              Filter reviews by photos
            </label>
            <select
              id="photo-filter-reviews"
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
              className="px-8 py-4 bg-[#639D3D] text-white border-none rounded-lg text-base font-semibold cursor-pointer transition-colors hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-[#639d3d] focus:ring-offset-2"
              aria-label="Load more customer reviews"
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
