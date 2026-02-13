import { useState } from "react";
import { reviewsData } from "./reviewsData";
import { StarRating } from "./StarRating";
import { ThumbsUp, ThumbsDown, ChevronDown, ChevronUp } from "lucide-react";
import OneBottle from "@/assets/images/bottle/1pouch-balls.png";

export const ReviewsList = () => {
  const [expandedReviews, setExpandedReviews] = useState<Record<string, boolean>>({});

  const toggleReview = (id: string) => {
    setExpandedReviews((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };
  return (
    <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
      <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-[1400px] mx-auto px-[15px] md:text-base md:leading-[28.8px] md:px-[50px]">
        <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
            <div
              aria-label="Rated 4.8 out of 5 stars Based on 1,847 reviews"
              role="region"
              className="text-neutral-950 text-sm box-border caret-transparent leading-[22.4px] max-w-[1200px] mx-auto py-[18px]"
            >
              <div className="box-border caret-transparent">
                <div className="box-border caret-transparent overflow-x-clip">
                  <div className="box-border caret-transparent flex flex-wrap justify-around w-full mr-0 md:w-[calc(100%_+_48px)] md:-mr-12">
                    <div className="box-border caret-transparent flex flex-col justify-start w-full mr-0 mb-6 md:w-[calc(33.3333%_-_48px)] md:mr-12">
                      <div className="box-border caret-transparent flex h-fit justify-center text-center mb-6 md:justify-start md:text-left">
                        <div className="items-center box-border caret-transparent gap-x-4 flex text-center md:text-left">
                          <div className="text-xl font-semibold box-border caret-transparent leading-8 text-center md:text-left">
                            <span className="box-border caret-transparent inline-block text-center mr-2 md:text-left">
                              {" "}
                              4.8{" "}
                            </span>
                            <span className="box-border caret-transparent inline-block text-center md:text-left">
                              <StarRating rating={4.8} />
                            </span>
                          </div>
                          <div className="text-zinc-500 text-xs box-border caret-transparent leading-[19.2px] text-center md:text-left">
                            {" "}
                            Based on 1,847 reviews{" "}
                          </div>
                        </div>
                      </div>
                      <div className="box-border caret-transparent flex h-fit justify-center text-center md:justify-start md:text-left">
                        <div className="box-border caret-transparent max-w-[350px] min-w-[200px] text-center w-[350px] md:text-left">
                          <div className="items-center box-border caret-transparent gap-x-3 grid grid-cols-[min-content_1fr_min-content] leading-[14px] gap-y-2.5 text-center md:text-left">
                            <div className="text-xs items-center box-border caret-transparent flex justify-between leading-3 text-center text-nowrap md:text-left">
                              <span className="box-border caret-transparent block text-center text-nowrap mr-1 md:text-left">
                                {" "}
                                5{" "}
                              </span>
                              <span className="box-border caret-transparent block text-center text-nowrap md:text-left">
                                <div className="relative box-border caret-transparent inline-block text-center text-nowrap md:text-left">
                                  <img
                                    src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-57.svg"
                                    alt="Icon"
                                    className="box-border caret-transparent h-3 text-center text-nowrap md:text-left"
                                  />
                                </div>
                              </span>
                            </div>
                            <div className="bg-neutral-100 box-border caret-transparent h-1.5 text-center rounded-[3px] md:text-left">
                                      <div className="bg-[#C49A43] box-border caret-transparent h-full max-w-full min-w-1.5 text-center w-[88.955%] rounded-[3px] md:text-left"></div>
                                    </div>
                                    <div className="text-zinc-500 text-xs box-border caret-transparent leading-3 text-right text-nowrap">
                                      {" "}
                                      1,643{" "}
                                    </div>
                                    <div className="text-xs items-center box-border caret-transparent flex justify-between leading-3 text-center text-nowrap md:text-left">
                                      <span className="box-border caret-transparent block text-center text-nowrap mr-1 md:text-left">
                                        {" "}
                                        4{" "}
                                      </span>
                                      <span className="box-border caret-transparent block text-center text-nowrap md:text-left">
                                        <div className="relative box-border caret-transparent inline-block text-center text-nowrap md:text-left">
                                          <img
                                            src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-57.svg"
                                            alt="Icon"
                                            className="box-border caret-transparent h-3 text-center text-nowrap md:text-left"
                                          />
                                        </div>
                                      </span>
                                    </div>
                                    <div className="bg-neutral-100 box-border caret-transparent h-1.5 text-center rounded-[3px] md:text-left">
                                      <div className="bg-[#C49A43] box-border caret-transparent h-full max-w-full min-w-1.5 text-center w-[8.013%] rounded-[3px] md:text-left"></div>
                                    </div>
                                    <div className="text-zinc-500 text-xs box-border caret-transparent leading-3 text-right text-nowrap">
                                      {" "}
                                      148{" "}
                                    </div>
                                    <div className="text-xs items-center box-border caret-transparent flex justify-between leading-3 text-center text-nowrap md:text-left">
                                      <span className="box-border caret-transparent block text-center text-nowrap mr-1 md:text-left">
                                        {" "}
                                        3{" "}
                                      </span>
                                      <span className="box-border caret-transparent block text-center text-nowrap md:text-left">
                                        <div className="relative box-border caret-transparent inline-block text-center text-nowrap md:text-left">
                                          <img
                                            src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-57.svg"
                                            alt="Icon"
                                            className="box-border caret-transparent h-3 text-center text-nowrap md:text-left"
                                          />
                                        </div>
                                      </span>
                                    </div>
                                    <div className="bg-neutral-100 box-border caret-transparent h-1.5 text-center rounded-[3px] md:text-left">
                                      <div className="bg-[#C49A43] box-border caret-transparent h-full max-w-full min-w-1.5 text-center w-[2.003%] rounded-[3px] md:text-left"></div>
                                    </div>
                                    <div className="text-zinc-500 text-xs box-border caret-transparent leading-3 text-right text-nowrap">
                                      {" "}
                                      37{" "}
                                    </div>
                                    <div className="text-xs items-center box-border caret-transparent flex justify-between leading-3 text-center text-nowrap md:text-left">
                                      <span className="box-border caret-transparent block text-center text-nowrap mr-1 md:text-left">
                                        {" "}
                                        2{" "}
                                      </span>
                                      <span className="box-border caret-transparent block text-center text-nowrap md:text-left">
                                        <div className="relative box-border caret-transparent inline-block text-center text-nowrap md:text-left">
                                          <img
                                            src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-57.svg"
                                            alt="Icon"
                                            className="box-border caret-transparent h-3 text-center text-nowrap md:text-left"
                                          />
                                        </div>
                                      </span>
                                    </div>
                                    <div className="bg-neutral-100 box-border caret-transparent h-1.5 text-center rounded-[3px] md:text-left">
                                      <div className="bg-[#C49A43] box-border caret-transparent h-full max-w-full min-w-1.5 text-center w-[1.0989%] rounded-[3px] md:text-left"></div>
                                    </div>
                                    <div className="text-zinc-500 text-xs box-border caret-transparent leading-3 text-right text-nowrap">
                                      {" "}
                                      11{" "}
                                    </div>
                                    <div className="text-xs items-center box-border caret-transparent flex justify-between leading-3 text-center text-nowrap md:text-left">
                                      <span className="box-border caret-transparent block text-center text-nowrap mr-1 md:text-left">
                                        {" "}
                                        1{" "}
                                      </span>
                                      <span className="box-border caret-transparent block text-center text-nowrap md:text-left">
                                        <div className="relative box-border caret-transparent inline-block text-center text-nowrap md:text-left">
                                          <img
                                            src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-57.svg"
                                            alt="Icon"
                                            className="box-border caret-transparent h-3 text-center text-nowrap md:text-left"
                                          />
                                        </div>
                                      </span>
                                    </div>
                                    <div className="bg-neutral-100 box-border caret-transparent h-1.5 text-center rounded-[3px] md:text-left">
                                      <div className="bg-[#C49A43] box-border caret-transparent h-full max-w-full min-w-1.5 text-center w-[0.824176%] rounded-[3px] md:text-left"></div>
                                    </div>
                            <div className="text-zinc-500 text-xs box-border caret-transparent leading-3 text-right text-nowrap">
                              {" "}
                              8{" "}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="box-border caret-transparent flex flex-col justify-start w-full mr-0 mb-6 md:w-[calc(33.3333%_-_48px)] md:mr-12">
                      <div className="box-border caret-transparent flex h-fit justify-center text-center mb-6 md:justify-start md:text-left">
                        <div className="box-border caret-transparent text-center md:text-left">
                          <strong className="text-xl font-bold box-border caret-transparent block leading-8 text-center mr-0 md:inline md:text-left md:mr-2">
                            96%
                          </strong>
                          <span className="text-zinc-500 box-border caret-transparent block text-center mr-0 md:inline md:text-left md:mr-2">
                            would recommend these products
                          </span>
                        </div>
                      </div>
                      <div className="box-border caret-transparent h-fit justify-center text-center md:justify-start md:text-left"></div>
                    </div>
                    {/* <div className="box-border caret-transparent flex flex-col justify-start w-full mr-0 mb-6 md:w-[calc(33.3333%_-_48px)] md:mr-12">
                      <div className="box-border caret-transparent flex h-fit justify-center text-center md:justify-start md:text-left">
                        <div className="box-border caret-transparent text-center w-full md:text-left">
                          <div className="box-border caret-transparent h-full text-center w-full md:text-left">
                            <ul className="box-border caret-transparent gap-x-1 grid grid-cols-[repeat(3,1fr)] h-full gap-y-1 text-center pl-0 md:text-left">
                              {[...Array(9)].map((_, i) => (
                                <li
                                  key={i}
                                  className="relative box-border caret-transparent h-[112.333px] list-none max-w-full text-center md:h-[117.667px] md:text-left"
                                >
                                  <div className="relative bg-neutral-100 box-border caret-transparent h-full leading-[0px] text-center w-[112.333px] overflow-hidden md:text-left md:w-[117.667px] before:accent-auto before:box-border before:caret-transparent before:text-gray-400 before:block before:text-xs before:not-italic before:normal-nums before:font-normal before:h-3 before:tracking-[0.6px] before:leading-3 before:list-outside before:list-none before:pointer-events-auto before:absolute before:text-center before:indent-[0px] before:normal-case before:visible before:w-3 before:m-auto before:border-separate before:inset-0 before:font-oke_widget_icons before:md:text-left">
                                    <button
                                      role="button"
                                      type="button"
                                      className="text-black bg-transparent caret-transparent h-full tracking-[normal] leading-[normal] outline-offset-1 text-center w-full overflow-hidden p-0"
                                    ></button>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div> */}
                  </div>
                </div>
                <div className="box-border caret-transparent">
                  <div
                    aria-label="Reviews"
                    role="tabpanel"
                    className="box-border caret-transparent"
                  >
                    <div className="box-border caret-transparent">
                      <div className="box-border caret-transparent">
                        <div className="box-border caret-transparent flex flex-wrap justify-between mb-10">
                          <button
                            type="button"
                            className="relative text-white font-bold bg-[#C49A43] hover:bg-[#A37F35] transition-colors caret-transparent block tracking-[normal] leading-[14px] order-1 text-center border border-transparent px-6 py-3 rounded-bl rounded-br rounded-tl rounded-tr border-solid shadow-sm"
                          >
                            <span className="box-border caret-transparent align-middle"></span>
                            <span className="box-border caret-transparent">
                              {" "}
                              Filters{" "}
                            </span>
                          </button>
                          <div
                            role="region"
                            className="box-border caret-transparent order-3 w-full"
                          ></div>
                          <div className="box-border caret-transparent shrink-0 order-2 ml-auto">
                            <button
                              type="button"
                              className="relative text-white font-bold bg-[#C49A43] hover:bg-[#A37F35] transition-colors box-border caret-transparent inline-block leading-[14px] text-center border border-transparent px-6 py-3 rounded-bl rounded-br rounded-tl rounded-tr border-solid shadow-sm"
                            >
                              {" "}
                              Write a Review{" "}
                            </button>
                          </div>
                        </div>
                        <div className="items-end box-border caret-transparent flex justify-between pb-2">
                          <div className="text-zinc-500 box-border caret-transparent">
                            {" "}
                            1,092 reviews{" "}
                          </div>
                          <div className="box-border caret-transparent">
                            <div className="box-border caret-transparent">
                              <label className="font-semibold box-border caret-transparent mr-4">
                                {" "}
                                Sort{" "}
                              </label>
                              <select
                                aria-label="Sort"
                                className="bg-transparent bg-[url(data:image/svg+xml;charset=utf-8,%3Csvg%20fill=%27currentColor%27%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2024%2024%27%3E%3Cpath%20d=%27M7%2010l5%205%205-5z%27/%3E%3Cpath%20d=%27M0%200h24v24H0z%27%20fill=%27none%27/%3E%3C/svg%3E)] bg-no-repeat caret-transparent tracking-[normal] leading-[normal] outline-offset-4 bg-right pl-3 pr-6"
                              >
                                <option
                                  value="date desc"
                                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                                >
                                  Most Recent
                                </option>
                                <option
                                  value="date asc"
                                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                                >
                                  Oldest
                                </option>
                                <option
                                  value="helpful desc"
                                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                                >
                                  Most Helpful
                                </option>
                                <option
                                  value="has_media desc"
                                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                                >
                                  Photos &amp; Videos
                                </option>
                                <option
                                  value="rating desc"
                                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                                >
                                  Highest Rating
                                </option>
                                <option
                                  value="rating asc"
                                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                                >
                                  Lowest Rating
                                </option>
                                <option
                                  value="unhelpful desc"
                                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                                >
                                  Least Helpful
                                </option>
                              </select>
                            </div>
                          </div>
                        </div>
                        <div className="relative border-b-neutral-950 border-l-neutral-950 border-r-neutral-950 border-t-zinc-400 box-border caret-transparent border-t">
                          <ul className="box-border caret-transparent list-none text-left mb-4 pl-0">
                            {reviewsData.map((review) => (
                              <li
                                key={review.id}
                                className="border-b-zinc-400 border-l-neutral-950 border-r-neutral-950 border-t-neutral-950 box-border caret-transparent py-4 border-b md:py-6"
                              >
                                <div className="items-stretch box-border caret-transparent flex flex-col md:flex-row">
                                  <div className="relative text-xs bg-neutral-100 box-border caret-transparent basis-auto shrink leading-[19.2px] border border-zinc-400 mr-0 mb-4 p-3 border-solid md:basis-[300px] md:shrink-0 md:mr-6 md:mb-0 md:p-4">
                                    <div className="box-border caret-transparent mr-[60px] md:mr-0">
                                      <div className="items-center box-border caret-transparent flex">
                                        <div className="box-border caret-transparent mr-2 md:mr-4">
                                          <div className="relative box-border caret-transparent h-12 leading-[48px] w-12">
                                            <strong className="absolute font-bold bg-gray-200 box-border caret-transparent block text-center w-full rounded-[50%] left-0">
                                              {" "}
                                              {review.author.initials}{" "}
                                            </strong>
                                          </div>
                                        </div>
                                        <div className="box-border caret-transparent">
                                          <div className="box-border caret-transparent">
                                            <strong className="font-bold box-border caret-transparent">
                                              {" "}
                                              {review.author.name}{" "}
                                            </strong>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="box-border caret-transparent">
                                      <div className="box-border caret-transparent mt-4">
                                        <div className="items-center box-border caret-transparent flex">
                                          <a
                                            href={review.product.url}
                                            className="box-border caret-transparent block h-12 leading-[0px] min-h-12 min-w-12 w-12 mr-4"
                                          >
                                            <img
                                              src={OneBottle}
                                              alt={review.product.name}
                                              className="box-border caret-transparent h-auto max-w-full align-middle inline-block"
                                            />
                                          </a>
                                          <div className="box-border caret-transparent">
                                            <div className="font-semibold box-border caret-transparent">
                                              {" "}
                                              Reviewing{" "}
                                            </div>
                                            <a
                                              href={review.product.url}
                                              aria-label={`View ${review.product.name}`}
                                              className="box-border caret-transparent"
                                            >
                                              {" "}
                                              {review.product.name}{" "}
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                      {review.recommend && (
                                        <div className="box-border caret-transparent mt-4">
                                          <div className="flex items-center gap-x-1.5 text-xs text-zinc-600">
                                            <div className="bg-[#C49A43] p-1 rounded-full flex items-center justify-center">
                                              <ThumbsUp size={10} className="text-white fill-white" />
                                            </div>
                                            <span className="box-border caret-transparent">
                                              I recommend this product
                                            </span>
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                  <div className="box-border caret-transparent w-full px-2 md:px-0">
                                    <div className="box-border caret-transparent">
                                      <div className="box-border caret-transparent w-full">
                                        <div className="box-border caret-transparent w-full">
                                          <div className="items-center box-border caret-transparent gap-x-2 flex flex-wrap justify-between gap-y-2">
                                            <div className="box-border caret-transparent -ml-0.5">
                                              <StarRating rating={review.rating} />
                                            </div>
                                          </div>
                                          <div
                                            role="heading"
                                            className="font-semibold box-border caret-transparent flow-root capitalize w-full overflow-hidden mt-2"
                                          >
                                            {review.title}
                                          </div>
                                          <div
                                            className={`box-border caret-transparent w-full overflow-hidden mt-2 transition-all duration-300 ease-in-out ${
                                              expandedReviews[review.id] || review.expandedOnDesktop
                                                ? "h-auto"
                                                : "h-[101px] md:h-[105px]"
                                            }`}
                                          >
                                            {review.content}
                                          </div>
                                          <button
                                            type="button"
                                            onClick={() => toggleReview(review.id)}
                                            className={`bg-transparent caret-transparent flex items-center gap-x-1 tracking-[normal] leading-[25.2px] underline w-full mr-auto p-0 mt-2 text-zinc-600 hover:text-zinc-900 transition-colors ${
                                              review.expandedOnDesktop ? "md:hidden" : ""
                                            }`}
                                          >
                                            <span className="box-border caret-transparent">
                                              {expandedReviews[review.id] ? "Read Less" : "Read More"}
                                            </span>
                                            {expandedReviews[review.id] ? (
                                              <ChevronUp size={16} />
                                            ) : (
                                              <ChevronDown size={16} />
                                            )}
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                    {review.hasMedia && (
                                      <div className="box-border caret-transparent w-full mt-8">
                                        <div className="box-border caret-transparent">
                                          <div className="box-border caret-transparent inline-block h-full w-full">
                                            <ul className="box-border caret-transparent gap-x-1 flex flex-nowrap h-full justify-start list-[circle] gap-y-1 -mb-1 pl-0 md:flex-wrap">
                                              <li className="relative box-border caret-transparent h-[200px] list-none max-w-full">
                                                <div className="relative bg-neutral-100 box-border caret-transparent h-full leading-[0px] w-[150px] overflow-hidden before:accent-auto before:box-border before:caret-transparent before:text-gray-400 before:block before:text-xs before:not-italic before:normal-nums before:font-normal before:h-3 before:tracking-[0.6px] before:leading-3 before:list-outside before:list-none before:pointer-events-auto before:absolute before:text-left before:indent-[0px] before:normal-case before:visible before:w-3 before:m-auto before:border-separate before:inset-0 before:font-oke_widget_icons">
                                                  <button
                                                    role="button"
                                                    type="button"
                                                    className="text-black bg-transparent caret-transparent h-full tracking-[normal] leading-[normal] outline-offset-1 text-center w-[150px] overflow-hidden p-0"
                                                  ></button>
                                                </div>
                                              </li>
                                            </ul>
                                          </div>
                                        </div>
                                      </div>
                                    )}
                                    <div className="items-center box-border caret-transparent gap-x-1 flex flex-wrap justify-between gap-y-1 text-right w-full mt-4">
                                      <div className="box-border caret-transparent gap-x-1 flex-wrap gap-y-1"></div>
                                      <div className="box-border caret-transparent">
                                        <div className="text-zinc-500 text-xs box-border caret-transparent leading-3 ml-auto">
                                          <span className="box-border caret-transparent">
                                            Was this helpful?
                                          </span>
                                          <div className="box-border caret-transparent inline-flex items-center align-text-bottom ml-3 gap-x-3">
                                            <button
                                              type="button"
                                              className="bg-transparent caret-transparent flex items-center gap-x-1 text-zinc-500 hover:text-zinc-700 transition-colors p-0"
                                            >
                                              <ThumbsUp size={14} className="opacity-50" />
                                              <span className="box-border caret-transparent inline-block pointer-events-none align-middle text-xs">
                                                {review.helpfulCount}
                                              </span>
                                            </button>
                                            <button
                                              type="button"
                                              className="bg-transparent caret-transparent flex items-center gap-x-1 text-zinc-500 hover:text-zinc-700 transition-colors p-0"
                                            >
                                              <ThumbsDown size={14} className="opacity-50" />
                                              <span className="box-border caret-transparent inline-block pointer-events-none align-middle text-xs">
                                                {review.unhelpfulCount}
                                              </span>
                                            </button>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
