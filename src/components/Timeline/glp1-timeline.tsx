import type React from "react";
import { useEffect, useRef, useState } from "react";
import { useTimelineHeight } from "../../hooks/useTimelineHeight";
import { LazyImage } from "../LazyImage";
import CalenderIcon from "../../assets/images/icons/calender-timeline.webp";

interface TimelineStep {
  period: string;
  description: string;
  icon: React.ReactNode;
  reverse?: boolean;
}

const timelineSteps: TimelineStep[] = [
  {
    period: "1 Week",
    description:
      "Energy crashes fade — yerba maté keeps metabolism steady and cuts mindless snacking.",
    icon: (
      <svg
        width="39"
        height="39"
        viewBox="0 0 39 39"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M31.0781 17.0617H20.7187L21.9375 1.8273L7.92188 21.9367H18.2812L17.0625 37.171L31.0781 17.0617Z"
          fill="#ffe5a5"
          style={{ fill: "#ffbc42", fillOpacity: 1 }}
        ></path>
        <path
          d="M21.9069 1.21823C21.7191 1.22745 21.5464 1.32464 21.4391 1.47914L7.42226 21.5867C7.14052 21.9905 7.42919 22.5445 7.92158 22.5449H17.62L16.4549 37.124C16.4084 37.7415 17.2058 38.0268 17.5615 37.5198L31.5783 17.4123C31.8601 17.0084 31.5714 16.4545 31.079 16.4541H20.7193C19.9067 16.4541 19.9067 17.6732 20.7193 17.6732H29.914L17.8494 34.9783L18.8885 21.9871C18.9189 21.6313 18.6383 21.3258 18.2812 21.3258H9.08665L21.1512 4.0207L20.3055 14.5828C20.2198 15.409 21.4708 15.511 21.5201 14.6818L22.5457 1.87506C22.5747 1.50819 22.2745 1.19937 21.9069 1.21823Z"
          fill="black"
          style={{ fill: "black", fillOpacity: 1 }}
        ></path>
      </svg>
    ),
  },
  {
    period: "1 Month",
    description:
      "Cravings begin to settle as green banana fibers feed your gut and boost GLP-1.",
    reverse: true,
    icon: (
      <svg
        width="39"
        height="39"
        viewBox="0 0 39 39"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_96_57107)">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M35.237 21.1559C39.4426 16.9503 39.4426 10.0698 35.237 5.86638C30.9536 1.58089 24.8051 1.80976 20.3965 5.49318C20.1494 5.70227 19.8361 5.817 19.5124 5.817C19.1887 5.817 18.8755 5.70227 18.6283 5.49318C14.2176 1.81006 8.06907 1.58119 3.78572 5.86638C-0.789032 10.4411 -0.212789 17.1576 4.22182 21.592L18.5377 35.9057C18.7964 36.1639 19.147 36.309 19.5126 36.309C19.8781 36.309 20.2287 36.1639 20.4874 35.9057L35.237 21.1559Z"
            fill="#639d3d"
            style={{ fill: "#639d3d", fillOpacity: 1 }}
          ></path>
          <path
            d="M36.0624 21.1708C35.9336 21.3136 35.8044 21.4494 35.6675 21.5864L20.9177 36.3361C20.7335 36.5212 20.5143 36.6679 20.273 36.7677C20.0316 36.8675 19.7729 36.9185 19.5117 36.9176H19.5096C19.2488 36.9183 18.9905 36.8672 18.7496 36.7672C18.5087 36.6672 18.29 36.5204 18.1064 36.3352L4.0505 22.2816C3.99254 22.2254 3.94634 22.1582 3.91459 22.084C3.88283 22.0098 3.86615 21.93 3.86552 21.8493C3.86488 21.7686 3.88031 21.6885 3.9109 21.6138C3.94149 21.5391 3.98664 21.4713 4.04371 21.4142C4.10077 21.3571 4.16863 21.3119 4.24331 21.2813C4.318 21.2506 4.39804 21.2352 4.47876 21.2358C4.55948 21.2364 4.63928 21.253 4.7135 21.2847C4.78773 21.3165 4.85491 21.3626 4.91113 21.4206L18.9681 35.4751C19.0392 35.5467 19.1238 35.6034 19.2169 35.642C19.3101 35.6806 19.41 35.7003 19.5109 35.7H19.5117C19.6129 35.7004 19.7132 35.6807 19.8067 35.6421C19.9003 35.6036 19.9853 35.5468 20.0567 35.4751L34.8066 20.7254C34.9284 20.6035 35.0438 20.4821 35.1586 20.355C35.2122 20.2956 35.2769 20.2474 35.3491 20.2131C35.4213 20.1788 35.4996 20.159 35.5794 20.1549C35.6592 20.1508 35.7391 20.1625 35.8144 20.1893C35.8898 20.2161 35.9591 20.2574 36.0184 20.311C36.0778 20.3646 36.126 20.4293 36.1603 20.5015C36.1946 20.5737 36.2144 20.652 36.2185 20.7318C36.2226 20.8117 36.2109 20.8915 36.1841 20.9668C36.1573 21.0422 36.116 21.1115 36.0624 21.1708ZM1.37013 17.8766C1.46903 17.8765 1.56642 17.8523 1.65387 17.8061C1.74133 17.7599 1.81623 17.6931 1.8721 17.6115C1.92796 17.5299 1.96312 17.4359 1.97454 17.3376C1.98595 17.2394 1.97328 17.1398 1.93761 17.0476C0.454657 13.2233 1.30676 9.20448 4.21638 6.29676C8.08008 2.43101 13.8462 2.29262 18.2378 5.95975C18.5953 6.25862 19.0465 6.42236 19.5124 6.42236C19.9784 6.42236 20.4295 6.25862 20.787 5.95975C25.1769 2.29216 30.9423 2.43055 34.8066 6.29707C37.3276 8.81582 38.3482 12.5456 37.4705 16.0306C37.4355 16.1856 37.4626 16.3481 37.5458 16.4834C37.629 16.6187 37.7618 16.7162 37.9159 16.7549C38.0699 16.7937 38.233 16.7707 38.3704 16.6909C38.5077 16.611 38.6084 16.4807 38.651 16.3276C39.1261 14.4364 39.1152 12.4557 38.6193 10.5698C38.1065 8.62737 37.0879 6.85565 35.6674 5.43514C33.4951 3.26224 30.7981 2.10282 27.868 2.08264C27.8428 2.08264 27.8182 2.08264 27.7931 2.08264C25.0427 2.08264 22.28 3.12606 20.0068 5.02547C19.8691 5.14309 19.6939 5.20771 19.5127 5.20771C19.3316 5.20771 19.1564 5.14309 19.0186 5.02547C16.7436 3.12583 13.981 2.08234 11.23 2.08234C11.2051 2.08234 11.18 2.08234 11.1551 2.08234C8.22486 2.10252 5.52766 3.26209 3.35544 5.43545C0.0944106 8.69457 -0.860052 13.2 0.802337 17.4877C0.8467 17.6022 0.924671 17.7007 1.02601 17.7701C1.12734 17.8395 1.2473 17.8766 1.37013 17.8766ZM34.562 16.7515C34.6371 16.779 34.7169 16.7914 34.7968 16.788C34.8767 16.7846 34.9551 16.7655 35.0276 16.7318C35.1001 16.6981 35.1653 16.6504 35.2193 16.5914C35.2734 16.5325 35.3153 16.4635 35.3426 16.3883C36.4132 13.4549 35.7169 10.072 33.5686 7.76966C33.4585 7.6516 33.3059 7.58213 33.1445 7.57655C32.9831 7.57096 32.8261 7.62972 32.7081 7.73988C32.59 7.85005 32.5205 8.00261 32.515 8.16399C32.5094 8.32538 32.5681 8.48237 32.6783 8.60044C34.517 10.5708 35.1138 13.4638 34.1988 15.9708C34.1714 16.0459 34.159 16.1257 34.1624 16.2056C34.1659 16.2854 34.185 16.3639 34.2187 16.4364C34.2524 16.5089 34.3001 16.574 34.359 16.6281C34.4179 16.6821 34.4869 16.7241 34.562 16.7515ZM30.3234 5.66013C30.2477 5.6331 30.1673 5.62136 30.0869 5.62559C30.0065 5.62982 29.9278 5.64994 29.8553 5.68478C29.7828 5.71962 29.7179 5.76849 29.6643 5.82857C29.6108 5.88865 29.5697 5.95874 29.5434 6.03479C29.5172 6.11085 29.5062 6.19136 29.5113 6.27166C29.5163 6.35197 29.5372 6.43048 29.5728 6.50266C29.6083 6.57484 29.6578 6.63926 29.7185 6.69218C29.7791 6.74511 29.8496 6.7855 29.9259 6.81101C30.2981 6.94044 30.6587 7.10121 31.0037 7.29159C31.1451 7.36775 31.3108 7.38497 31.4649 7.3395C31.6189 7.29403 31.7487 7.18955 31.826 7.04881C31.9034 6.90808 31.922 6.74248 31.8778 6.58809C31.8336 6.4337 31.7302 6.30301 31.5902 6.22449C31.1846 6.0009 30.7609 5.81211 30.3234 5.66013ZM38.391 17.8635H27.1752L26.244 14.5664C26.1861 14.3572 26.0605 14.173 25.8869 14.0426C25.7133 13.9123 25.5015 13.843 25.2844 13.8457H25.2748C25.0638 13.8429 24.8579 13.9105 24.6896 14.0378C24.5214 14.1651 24.4003 14.3449 24.3456 14.5487L23.1651 19.0609L22.7571 13.1769C22.737 12.9452 22.636 12.7279 22.4717 12.5632C22.3074 12.3985 22.0904 12.2969 21.8587 12.2762C21.6269 12.2556 21.3953 12.3171 21.2045 12.4502C21.0137 12.5832 20.8758 12.7792 20.815 13.0037L17.4639 25.5077L14.1778 13.2424C14.1214 13.0323 13.9973 12.8466 13.8247 12.7142C13.652 12.5818 13.4406 12.5099 13.2231 12.5098C13.0055 12.5097 12.794 12.5813 12.6212 12.7135C12.4485 12.8457 12.3241 13.0312 12.2674 13.2412L10.7371 18.9494H0.614598C0.453123 18.9494 0.298263 19.0136 0.184083 19.1277C0.0699035 19.2419 0.00575804 19.3968 0.00575804 19.5583C0.00575804 19.7197 0.0699035 19.8746 0.184083 19.9888C0.298263 20.1029 0.453123 20.1671 0.614598 20.1671H10.9124C11.1304 20.169 11.3427 20.098 11.5158 19.9654C11.6888 19.8328 11.8126 19.6462 11.8675 19.4353L13.2224 14.3812L16.508 26.6458C16.5636 26.8564 16.6879 27.0425 16.8611 27.1746C17.0343 27.3067 17.2466 27.3772 17.4644 27.3751H17.4671C17.6847 27.3768 17.8966 27.3058 18.0692 27.1733C18.2418 27.0409 18.3652 26.8546 18.4198 26.644L21.6374 14.637L22.0474 20.5494C22.0665 20.7787 22.165 20.9942 22.3258 21.1588C22.4867 21.3234 22.6998 21.4267 22.9287 21.4511C23.1575 21.4754 23.3877 21.4192 23.5795 21.2922C23.7714 21.1652 23.913 20.9752 23.98 20.7551L25.301 15.7071L26.0505 18.3608C26.1082 18.5687 26.2327 18.7517 26.4048 18.8818C26.5768 19.012 26.7869 19.0819 27.0025 19.0808H38.391C38.4715 19.0817 38.5514 19.0666 38.6261 19.0364C38.7007 19.0062 38.7686 18.9615 38.8259 18.9049C38.8832 18.8483 38.9286 18.7809 38.9596 18.7066C38.9907 18.6322 39.0066 18.5525 39.0066 18.472C39.0066 18.3915 38.9907 18.3117 38.9596 18.2374C38.9286 18.1631 38.8832 18.0957 38.8259 18.0391C38.7686 17.9825 38.7007 17.9378 38.6261 17.9076C38.5514 17.8774 38.4715 17.8623 38.391 17.8632V17.8635Z"
            fill="#ecd241"
            style={{ fill: "#ecd241", fillOpacity: 1 }}
          ></path>
        </g>
        <defs>
          <clipPath id="clip0_96_57107">
            <rect
              width="39"
              height="39"
              fill="white"
              style={{ fill: "white", fillOpacity: 1 }}
            ></rect>
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    period: "2 Months",
    description:
      "Bloating starts to ease as cupuaçu calms digestion, helping you feel lighter.",
    icon: (
      <svg
        width="39"
        height="39"
        viewBox="0 0 39 39"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M19.5 34.3541C27.7037 34.3541 34.3541 27.7037 34.3541 19.5C34.3541 11.2962 27.7037 4.64581 19.5 4.64581C11.2962 4.64581 4.64581 11.2962 4.64581 19.5C4.64581 27.7037 11.2962 34.3541 19.5 34.3541Z"
          fill="#FFBC42"
          style={{
            fill: "#ffbc42",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M19.5 29.1875C14.8707 29.1875 11.1042 26.0003 11.1042 22.0833H12.3959C12.3959 25.2879 15.583 27.8958 19.5 27.8958C23.417 27.8958 26.6042 25.2879 26.6042 22.0833H27.8959C27.8959 26.0003 24.1294 29.1875 19.5 29.1875Z"
          fill="#2F0147"
          style={{
            fill: "#2f0147",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M16.9166 17.5625H15.625C15.625 16.1378 14.7557 14.9792 13.6875 14.9792C12.6193 14.9792 11.75 16.1378 11.75 17.5625H10.4583C10.4583 15.4254 11.9069 13.6875 13.6875 13.6875C15.468 13.6875 16.9166 15.4254 16.9166 17.5625Z"
          fill="#2F0147"
          style={{
            fill: "#2f0147",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M28.5416 17.5625H27.25C27.25 16.1378 26.3807 14.9792 25.3125 14.9792C24.2443 14.9792 23.375 16.1378 23.375 17.5625H22.0833C22.0833 15.4254 23.5319 13.6875 25.3125 13.6875C27.093 13.6875 28.5416 15.4254 28.5416 17.5625Z"
          fill="#2F0147"
          style={{
            fill: "#2f0147",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M19.5 6.58333C27.3469 6.58333 33.7083 12.0774 33.7083 18.8542H34.338C34.16 15.0386 32.5189 11.4383 29.7558 8.80106C26.9926 6.16382 23.3197 4.69238 19.5 4.69238C15.6803 4.69238 12.0074 6.16382 9.24424 8.80106C6.48108 11.4383 4.84003 15.0386 4.66199 18.8542H5.29167C5.29167 12.0774 11.6531 6.58333 19.5 6.58333Z"
          fill="#FFBC42"
          style={{
            fill: "#ffbc42",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M33.7083 18.8542C33.7083 25.6309 27.3468 31.125 19.5 31.125C11.6531 31.125 5.29165 25.6309 5.29165 18.8542H4.66196C4.65292 19.0686 4.64581 19.2837 4.64581 19.5C4.64581 23.4396 6.2108 27.2178 8.9965 30.0035C11.7822 32.7892 15.5604 34.3542 19.5 34.3542C23.4395 34.3542 27.2178 32.7892 30.0035 30.0035C32.7892 27.2178 34.3541 23.4396 34.3541 19.5C34.3541 19.2837 34.347 19.0686 34.338 18.8542H33.7083Z"
          fill="#FFBC42"
          style={{
            fill: "#ffbc42",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M28.4216 10.3458C28.6296 10.1377 28.5636 9.7343 28.274 9.44476C27.9845 9.15522 27.5811 9.08918 27.373 9.29726C27.165 9.50533 27.231 9.90873 27.5205 10.1983C27.8101 10.4878 28.2135 10.5539 28.4216 10.3458Z"
          fill="#F6FAFD"
          style={{
            fill: "#f6fafd",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M24.1202 7.17556C24.2244 7.0714 24.1915 6.86959 24.0467 6.72482C23.9019 6.58005 23.7001 6.54713 23.596 6.6513C23.4918 6.75546 23.5247 6.95726 23.6695 7.10204C23.8142 7.24681 24.0161 7.27972 24.1202 7.17556Z"
          fill="#F6FAFD"
          style={{
            fill: "#f6fafd",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M27.0089 9.57827C27.425 9.16212 27.2927 8.35512 26.7134 7.77578C26.1341 7.19645 25.3271 7.06416 24.9109 7.48031C24.4948 7.89647 24.6271 8.70347 25.2064 9.2828C25.7857 9.86214 26.5927 9.99442 27.0089 9.57827Z"
          fill="#F6FAFD"
          style={{
            fill: "#f6fafd",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M19.5 35C16.4344 35 13.4376 34.0909 10.8887 32.3878C8.3397 30.6846 6.35303 28.2638 5.17987 25.4316C4.00672 22.5993 3.69976 19.4828 4.29784 16.4761C4.89591 13.4694 6.37214 10.7076 8.53985 8.53985C10.7076 6.37214 13.4694 4.89591 16.4761 4.29784C19.4828 3.69976 22.5993 4.00672 25.4316 5.17987C28.2638 6.35303 30.6846 8.3397 32.3878 10.8887C34.0909 13.4376 35 16.4344 35 19.5C34.9952 23.6094 33.3606 27.5491 30.4549 30.4549C27.5491 33.3606 23.6094 34.9952 19.5 35ZM19.5 5.29167C16.6899 5.29167 13.9428 6.12498 11.6063 7.68621C9.26973 9.24744 7.44861 11.4665 6.37322 14.0627C5.29782 16.6589 5.01645 19.5158 5.56468 22.2719C6.11291 25.0281 7.46613 27.5597 9.4532 29.5468C11.4403 31.5339 13.972 32.8871 16.7281 33.4353C19.4842 33.9836 22.3411 33.7022 24.9373 32.6268C27.5335 31.5514 29.7526 29.7303 31.3138 27.3937C32.875 25.0572 33.7083 22.3101 33.7083 19.5C33.7041 15.733 32.2057 12.1216 29.5421 9.45792C26.8784 6.79426 23.267 5.29595 19.5 5.29167Z"
          fill="#2F0147"
          style={{
            fill: "#2f0147",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M19.5 29.1875C14.8707 29.1875 11.1042 26.0003 11.1042 22.0833H12.3959C12.3959 25.2879 15.583 27.8958 19.5 27.8958C23.417 27.8958 26.6042 25.2879 26.6042 22.0833H27.8959C27.8959 26.0003 24.1294 29.1875 19.5 29.1875Z"
          fill="#2F0147"
          style={{
            fill: "#2f0147",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M16.9166 17.5625H15.625C15.625 16.1378 14.7557 14.9792 13.6875 14.9792C12.6193 14.9792 11.75 16.1378 11.75 17.5625H10.4583C10.4583 15.4254 11.9069 13.6875 13.6875 13.6875C15.468 13.6875 16.9166 15.4254 16.9166 17.5625Z"
          fill="#2F0147"
          style={{
            fill: "#2f0147",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M28.5416 17.5625H27.25C27.25 16.1378 26.3807 14.9792 25.3125 14.9792C24.2443 14.9792 23.375 16.1378 23.375 17.5625H22.0833C22.0833 15.4254 23.5319 13.6875 25.3125 13.6875C27.093 13.6875 28.5416 15.4254 28.5416 17.5625Z"
          fill="#2F0147"
          style={{
            fill: "#2f0147",
            fillOpacity: 1,
          }}
        ></path>
      </svg>
    ),
  },
  {
    period: "3 Months",
    description:
      "Weight loss feels consistent — açaí antioxidants reduce inflammation that slows fat loss.",
    reverse: true,
    icon: (
      <svg
        width="39"
        height="39"
        viewBox="0 0 39 39"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M15.6727 18.9994C15.6727 13.9632 11.5901 9.88056 6.55389 9.88056C11.5901 9.88056 15.6727 5.7979 15.6727 0.761719C15.6727 5.7979 19.7554 9.88056 24.7916 9.88056C19.7554 9.88056 15.6727 13.9632 15.6727 18.9994Z"
          fill="#FFCD69"
          style={{
            fill: "#ffcd69",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M29.6065 25.8659C29.6065 22.1358 26.5827 19.112 22.8526 19.112C26.5827 19.112 29.6065 16.0881 29.6065 12.358C29.6065 16.0882 32.6304 19.112 36.3605 19.112C32.6304 19.112 29.6065 22.1358 29.6065 25.8659Z"
          fill="#FFCD69"
          style={{
            fill: "#ffcd69",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M11.5943 38.2383C11.5943 34.5082 8.57045 31.4844 4.84039 31.4844C8.57053 31.4844 11.5943 28.4605 11.5943 24.7305C11.5943 28.4606 14.6182 31.4844 18.3483 31.4844C14.6182 31.4844 11.5943 34.5082 11.5943 38.2383Z"
          fill="#FFCD69"
          style={{
            fill: "#ffcd69",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M6.55385 10.6423C11.162 10.6423 14.911 14.3912 14.911 18.9994C14.911 19.4201 15.252 19.7611 15.6727 19.7611C16.0934 19.7611 16.4344 19.4201 16.4344 18.9994C16.4344 14.3975 20.1733 10.6523 24.7729 10.6423H24.7915C25.2122 10.6423 25.5532 10.3013 25.5532 9.88056C25.5532 9.45986 25.2122 9.11884 24.7915 9.11884C20.1834 9.11884 16.4344 5.36989 16.4344 0.761719C16.4344 0.341022 16.0934 0 15.6727 0C15.252 0 14.911 0.341022 14.911 0.761719C14.911 1.91222 14.6817 3.02631 14.2295 4.07314C14.0626 4.45933 14.2404 4.90768 14.6266 5.07449C15.0128 5.24123 15.4612 5.06353 15.628 4.67733C15.6435 4.64138 15.6588 4.60528 15.674 4.56917C16.6768 6.96135 18.5946 8.87875 20.9872 9.88063C18.5933 10.883 16.675 12.8013 15.6727 15.1951C14.6708 12.8025 12.7534 10.8847 10.3612 9.88193C10.3973 9.86685 10.4333 9.85154 10.4693 9.83592C10.8555 9.66911 11.0333 9.22076 10.8664 8.83457C10.6996 8.44837 10.2512 8.27051 9.86504 8.43741C8.82407 8.88713 7.71638 9.1164 6.57236 9.11884C6.56604 9.11884 6.56009 9.11884 6.55377 9.11884C6.13315 9.11884 5.79205 9.45994 5.79205 9.88056C5.79213 10.3013 6.13315 10.6423 6.55385 10.6423Z"
          fill="black"
          style={{
            fill: "black",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M36.3605 18.3502C33.0564 18.3502 30.3683 15.6621 30.3683 12.358C30.3683 11.9373 30.0273 11.5963 29.6066 11.5963C29.1859 11.5963 28.8449 11.9373 28.8449 12.358C28.8449 15.6569 26.1655 18.3417 22.8686 18.3502C22.8632 18.3502 22.8579 18.3502 22.8527 18.3502C22.432 18.3502 22.0909 18.6913 22.0909 19.112C22.0909 19.5327 22.432 19.8737 22.8527 19.8737C26.1568 19.8737 28.8449 22.5618 28.8449 25.8659C28.8449 26.2866 29.1859 26.6276 29.6066 26.6276C30.0273 26.6276 30.3683 26.2866 30.3683 25.8659C30.3683 22.567 33.0477 19.8822 36.3446 19.8737H36.3605C36.7812 19.8737 37.1222 19.5327 37.1222 19.112C37.1222 18.6913 36.7812 18.3502 36.3605 18.3502ZM29.6065 22.5705C28.871 21.0689 27.6496 19.8476 26.148 19.112C27.6496 18.3764 28.871 17.1551 29.6065 15.6535C30.342 17.1551 31.5634 18.3764 33.065 19.112C31.5634 19.8476 30.342 21.0689 29.6065 22.5705Z"
          fill="black"
          style={{
            fill: "black",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M18.3483 30.7227C15.0442 30.7227 12.3561 28.0346 12.3561 24.7305C12.3561 24.3098 12.0151 23.9688 11.5944 23.9688C11.1737 23.9688 10.8327 24.3098 10.8327 24.7305C10.8327 28.0346 8.14456 30.7227 4.84045 30.7227C4.41976 30.7227 4.07874 31.0637 4.07874 31.4844C4.07874 31.9051 4.41976 32.2461 4.84045 32.2461C8.14456 32.2461 10.8327 34.9342 10.8327 38.2383C10.8327 38.659 11.1737 39.0001 11.5944 39.0001C12.0151 39.0001 12.3561 38.659 12.3561 38.2383C12.3561 34.9342 15.0442 32.2461 18.3483 32.2461C18.769 32.2461 19.11 31.9051 19.11 31.4844C19.11 31.0637 18.769 30.7227 18.3483 30.7227ZM11.5943 34.9428C10.8588 33.4413 9.63738 32.2198 8.1358 31.4843C9.63738 30.7488 10.8588 29.5275 11.5943 28.0259C12.3298 29.5275 13.5512 30.7488 15.0528 31.4843C13.5512 32.2199 12.3299 33.4413 11.5943 34.9428Z"
          fill="black"
          style={{
            fill: "black",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M32.935 33.5098H31.8523C31.4316 33.5098 31.0906 33.8508 31.0906 34.2715C31.0906 34.6922 31.4316 35.0332 31.8523 35.0332H32.935C33.3557 35.0332 33.6967 34.6922 33.6967 34.2715C33.6967 33.8508 33.3557 33.5098 32.935 33.5098Z"
          fill="black"
          style={{
            fill: "black",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M27.3608 33.5098H26.2781C25.8574 33.5098 25.5164 33.8508 25.5164 34.2715C25.5164 34.6922 25.8574 35.0332 26.2781 35.0332H27.3608C27.7815 35.0332 28.1225 34.6922 28.1225 34.2715C28.1225 33.8508 27.7815 33.5098 27.3608 33.5098Z"
          fill="black"
          style={{
            fill: "black",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M29.6065 35.7555C29.1858 35.7555 28.8448 36.0965 28.8448 36.5172V37.5999C28.8448 38.0206 29.1858 38.3616 29.6065 38.3616C30.0272 38.3616 30.3682 38.0206 30.3682 37.5999V36.5172C30.3682 36.0965 30.0272 35.7555 29.6065 35.7555Z"
          fill="black"
          style={{
            fill: "black",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M29.6065 30.1813C29.1858 30.1813 28.8448 30.5223 28.8448 30.943V32.0257C28.8448 32.4464 29.1858 32.7874 29.6065 32.7874C30.0272 32.7874 30.3682 32.4464 30.3682 32.0257V30.943C30.3682 30.5223 30.0272 30.1813 29.6065 30.1813Z"
          fill="black"
          style={{
            fill: "black",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M8.21375 17.2441C7.79305 17.2441 7.45203 17.5852 7.45203 18.0059C7.45203 18.4266 7.79305 18.7676 8.21375 18.7676H9.29645C9.71715 18.7676 10.0582 18.4266 10.0582 18.0059C10.0582 17.5852 9.71715 17.2441 9.29645 17.2441H8.21375Z"
          fill="black"
          style={{
            fill: "black",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M4.48391 18.0059C4.48391 17.5852 4.14288 17.2441 3.72219 17.2441H2.6394C2.21871 17.2441 1.87769 17.5852 1.87769 18.0059C1.87769 18.4266 2.21871 18.7676 2.6394 18.7676H3.72211C4.14288 18.7676 4.48391 18.4266 4.48391 18.0059Z"
          fill="black"
          style={{
            fill: "black",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M5.96796 22.0961C6.38865 22.0961 6.72968 21.7551 6.72968 21.3344V20.2517C6.72968 19.831 6.38865 19.49 5.96796 19.49C5.54726 19.49 5.20624 19.831 5.20624 20.2517V21.3344C5.20624 21.755 5.54726 22.0961 5.96796 22.0961Z"
          fill="black"
          style={{
            fill: "black",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M5.96796 16.5218C6.38865 16.5218 6.72968 16.1808 6.72968 15.7601V14.6774C6.72968 14.2567 6.38865 13.9156 5.96796 13.9156C5.54726 13.9156 5.20624 14.2567 5.20624 14.6774V15.7601C5.20624 16.1808 5.54726 16.5218 5.96796 16.5218Z"
          fill="black"
          style={{
            fill: "black",
            fillOpacity: 1,
          }}
        ></path>
        <path
          d="M13.0033 7.97291C13.528 7.98951 13.9232 7.39865 13.7071 6.92021C13.4627 6.30017 12.5442 6.29957 12.3003 6.92021C12.0838 7.39834 12.4786 7.98921 13.0033 7.97291Z"
          fill="black"
          style={{
            fill: "black",
            fillOpacity: 1,
          }}
        ></path>
      </svg>
    ),
  },
];

export function GLP1Timeline() {
  const [viewingSteps, setViewingSteps] = useState<boolean[]>(
    new Array(timelineSteps.length).fill(false)
  );
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineHeight = useTimelineHeight({
    timelineRef,
    totalSteps: timelineSteps.length,
  });

  const handleScroll = () => {
    if (!timelineRef.current) return;

    const sectionRect = timelineRef.current.getBoundingClientRect();
    const viewportMiddle = window.innerHeight * 0.7;

    const isInView = sectionRect.top < viewportMiddle && sectionRect.bottom > 0;

    if (isInView) {
      const scrollProgress = Math.max(
        0,
        Math.min(1, (viewportMiddle - sectionRect.top) / sectionRect.height)
      );
      const stepsToShow = Math.floor(
        scrollProgress * timelineSteps.length * 1.5
      );

      setViewingSteps((prev) => prev.map((_, index) => index <= stepsToShow));
    }
  };

  useEffect(() => {
    const throttledScroll = () => {
      requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", throttledScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener("scroll", throttledScroll);
    };
  }, []);

  return (
    <section className="relative w-full py-16 md:py-24 lg:pb-[32px] bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-[27px] md:text-5xl lg:text-6xl font-bold text-[#639d3d] leading-tight">
            What Should I Expect From Consistent
            <br />
            Use of Bom Dia GLP-1?
          </h2>
        </div>

        <div ref={timelineRef} className="relative">
          <div
            className="absolute left-6 md:left-1/2 top-0 w-1 bg-[#639d3d] md:transform md:-translate-x-1/2 z-0"
            style={{ height: lineHeight }}
          />

          {timelineSteps.map((step, index) => (
            <div
              key={index}
              className="relative mb-16 last:mb-0"
              data-timeline-step
            >
              <div className="absolute left-6 md:left-1/2 transform -translate-x-1/2 md:transform md:-translate-x-1/2 z-10">
                <div
                  className={`w-[30px] h-[30px] md:w-[52px] md:h-[52px] rounded-full bg-[#639d3d] shadow-lg flex items-center justify-center transition-all duration-500 ${
                    viewingSteps[index] ? "scale-100" : "scale-75 opacity-50"
                  }`}
                >
                  {viewingSteps[index] && (
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
              </div>

              <div className="ml-16 md:hidden">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-gray-300 rounded flex items-center justify-center">
                    <LazyImage
                      src={CalenderIcon}
                      alt="Calendar icon"
                      width={24}
                      height={24}
                    />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-800">
                    {step.period}
                  </h3>
                </div>

                <div
                  className={`bg-[#FDFFE0] border-2 border-[#639d3d] rounded-xl p-4 shadow-sm transition-all duration-700 ${
                    viewingSteps[index]
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                >
                  <div className="mb-4">{step.icon}</div>
                  <p className="text-black leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              <div className="hidden md:block">
                <div className="relative flex items-start top-4 md:gap-[32px] lg:gap-[152px]">
                  {/* Left side content (for odd indexes: 1 Month, 3 Months) */}
                  {index % 2 === 1 && (
                    <>
                      <div className="w-1/2 pr-8 flex items-center justify-end">
                        <div className="relative">
                          <div
                            className={`bg-[#FDFFE0] border-2 border-[#639d3d] rounded-xl p-6 shadow-sm max-w-sm transition-all duration-700 ${
                              viewingSteps[index]
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 translate-x-8"
                            }`}
                          >
                            <div className="mb-4">{step.icon}</div>
                            <p className="text-gray-700 text-[22px]">
                              {step.description}
                            </p>
                          </div>
                          <div className="absolute right-0 top-6 transform translate-x-full scale-140">
                            <div className="w-0 h-0 border-l-[12px] border-l-[#639d3d] border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent"></div>
                          </div>
                        </div>
                      </div>
                      <div className="w-1/2 pl-8 flex items-center justify-start">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gray-300 rounded flex items-center justify-center">
                            <LazyImage
                              src={CalenderIcon}
                              alt="Calendar icon"
                              width={24}
                              height={24}
                            />
                          </div>
                          <h3 className="text-[35px] font-semibold text-gray-800 whitespace-nowrap">
                            {step.period}
                          </h3>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Right side content (for even indexes: 1 Week, 2 Months) */}
                  {index % 2 === 0 && (
                    <>
                      <div className="w-1/2 pr-8 flex items-center justify-end">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gray-300 rounded flex items-center justify-center">
                            <LazyImage src={CalenderIcon} alt="Calendar icon" />
                          </div>
                          <h3 className="text-[35px] font-semibold text-gray-800 whitespace-nowrap">
                            {step.period}
                          </h3>
                        </div>
                      </div>
                      <div className="w-1/2 pl-8 flex items-center justify-start">
                        <div className="relative">
                          <div
                            className={`bg-[#FDFFE0] border-2 border-[#639d3d] rounded-xl p-6 shadow-sm max-w-sm transition-all duration-700 ${
                              viewingSteps[index]
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 -translate-x-8"
                            }`}
                          >
                            <div className="mb-4">{step.icon}</div>
                            <p className="text-gray-700 leading-relaxed">
                              {step.description}
                            </p>
                          </div>
                          <div className="absolute left-0 top-6 transform -translate-x-full">
                            <div className="w-0 h-0 border-r-[12px] border-r-[#639d3d] border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent"></div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full text-center flex flex-col gap-[5px] max-w-[465px] mt-[72px] justify-center mx-auto">
          <div className="max-w-[345px] sm:max-w-[440px] mx-auto relative w-full min-h-[70px] py-[5px] px-[10px] flex">
            <div className="hidden md:block absolute w-[15px] h-[15px] border-2 border-[#40a754] left-[5px] top-[-2px] border-r-0 border-b-0" />
            <div className="hidden md:block absolute w-[15px] h-[15px] border-2 border-[#40a754] right-[4px] bottom-[-3px] border-l-0 border-t-0" />

            <a
              href="#join_pkg"
              className="bg-[#00ad21] hover:bg-[#009a1e] transition-colors duration-200 py-[2.5px] px-[20px] md:px-[2.5px] w-full flex gap-[10px] justify-center items-center font-bold uppercase no-underline text-white shadow-[0_3px_3px_2px_rgba(0,0,0,0.2)] relative z-10 text-[17px] md:text-[19px] lg:text-[21px] rounded-sm"
              data-cy="cta-button"
            >
              <div className="hidden md:block absolute w-[15px] h-[15px] border-2 border-[#40a754] right-[-7px] top-[-7px] border-b-0 border-l-0" />
              <div className="hidden md:block absolute w-[15px] h-[15px] border-2 border-[#40a754] left-[-7px] bottom-[-7px] border-r-0 border-t-0" />
              UNLOCK YOUR NATURAL GLP-1 BOOST
            </a>
          </div>

          <div className="mt-[5px]">
            <ul className="flex flex-col md:flex-row items-center list-none p-0 justify-center gap-[10px] md:gap-[5px] text-black font-medium text-[12px] md:text-[14px] lg:text-[15px]">
              <li className="flex items-center text-left">
                <div className="min-w-[14px] min-h-[14px] bg-[#32CD32] rounded-full flex items-center justify-center relative mt-0 mr-[5px] shadow-sm">
                  <svg
                    className="w-[10px] h-[6px] text-white"
                    viewBox="0 0 10 6"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 3L4 5L8 1"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="tracking-normal">
                  60-Day Money Back Guarantee
                </div>
              </li>

              <li className="flex items-center text-left">
                <div className="min-w-[14px] min-h-[14px] bg-[#32CD32] rounded-full flex items-center justify-center relative mt-0 mr-[5px] shadow-sm">
                  <svg
                    className="w-[10px] h-[6px] text-white"
                    viewBox="0 0 10 6"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 3L4 5L8 1"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="tracking-normal">
                  Free Shipping<sup>+</sup>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
