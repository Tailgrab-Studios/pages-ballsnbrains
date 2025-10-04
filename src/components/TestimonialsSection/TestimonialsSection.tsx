import React, { useState } from "react";

// Import images
import starFilled from "../../assets/images/mgabfpsi-ks9ma3r.svg";
import starEmpty from "../../assets/images/mgabfpsi-llmasir.svg";
import verifiedIcon from "../../assets/images/mgabfpsi-p4ncgny.svg";
import customerImage1 from "../../assets/images/mgabfpsn-p3ymxuf.png";
import customerImage2 from "../../assets/images/mgabfpsn-65tgkem.png";
import customerImage3 from "../../assets/images/mgabfpsn-qdtghhh.png";
import customerImage4 from "../../assets/images/mgabfpsn-wtbqjxa.png";

interface Testimonial {
  id: string;
  name: string;
  rating: number;
  title: string;
  content: string;
  image: string;
  category: string;
}

interface TabButton {
  id: string;
  label: string;
  active: boolean;
}

const TestimonialsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState("taste");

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

  const testimonials: Testimonial[] = [
    // TASTE
    {
      id: "1",
      name: "Sarah M.",
      rating: 5,
      title: "Tastes Like A Tropical Vacation",
      content:
        "The flavor is incredible - like a mini getaway every morning. And it actually works! I'm not constantly thinking about food anymore.",
      image: customerImage1,
      category: "taste",
    },
    {
      id: "2",
      name: "Jennifer K.",
      rating: 5,
      title: "Refreshing Flavor That Beats Any Smoothie",
      content:
        "Light, tropical taste that isn't too sweet or artificial. Makes my morning routine something I look forward to every day.",
      image: customerImage2,
      category: "taste",
    },
    {
      id: "3",
      name: "Maria L.",
      rating: 5,
      title: "SO Much Better Than Diet Shakes",
      content:
        "No chalky aftertaste, just a smooth tropical flavor that keeps me satisfied. The best craving-control drink I've tried.",
      image: customerImage3,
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
      image: customerImage4,
      category: "value",
    },
    {
      id: "5",
      name: "Amanda T.",
      rating: 5,
      title: "Way Cheaper Than Ozempic and No Side Effects",
      content:
        "I get the same feeling of appetite control without the $1000/month price tag or nausea.",
      image: customerImage1,
      category: "value",
    },
    {
      id: "6",
      name: "Rachel P.",
      rating: 5,
      title: "Under $2 a day and feel the difference",
      content:
        "Bom Dia GLP-1 saves me money on groceries because I'm not constantly snacking.",
      image: customerImage2,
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
      image: customerImage3,
      category: "vs-others",
    },
    {
      id: "8",
      name: "Kelly W.",
      rating: 5,
      title: "Better Than Expensive Injections",
      content:
        "Bom Dia GLP-1 gives me natural appetite control without the scary side effects of synthetic hormones.",
      image: customerImage4,
      category: "vs-others",
    },
    {
      id: "9",
      name: "Michelle D.",
      rating: 5,
      title: "The Only One With Real Brazilian Superfoods",
      content:
        "Why do all other weight loss products use artificial ingredients when nature has the answer?",
      image: customerImage1,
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
      image: customerImage2,
      category: "benefits",
    },
    {
      id: "11",
      name: "Lauren B.",
      rating: 5,
      title: "Best Way to Start My Morning Routine",
      content:
        "Bom Dia GLP-1 is the first thing I drink each day. Sets me up for success.",
      image: customerImage3,
      category: "benefits",
    },
    {
      id: "12",
      name: "Stephanie F.",
      rating: 5,
      title: "My Go-To for Hormonal Craving Control",
      content:
        "A serving of Bom Dia GLP-1 during PMS keeps me from emotional eating.",
      image: customerImage4,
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
      image: customerImage1,
      category: "ingredients",
    },
    {
      id: "14",
      name: "Christina S.",
      rating: 5,
      title: "Way Healthier Than Synthetic Alternatives",
      content:
        "Didn't realize how many chemicals are in most weight loss products until I found this.",
      image: customerImage2,
      category: "ingredients",
    },
    {
      id: "15",
      name: "Danielle M.",
      rating: 5,
      title: "Natural GLP-1 Boost Without Side Effects",
      content:
        "Most appetite suppressants are loaded with stimulants. Bom Dia GLP-1 works naturally.",
      image: customerImage3,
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
      image: customerImage4,
      category: "convenience",
    },
    {
      id: "17",
      name: "Brittany K.",
      rating: 5,
      title: "Perfect for Travel, Work, and Busy Days",
      content:
        "I always keep a container at my office. Whether I'm stressed or tempted, it helps.",
      image: customerImage1,
      category: "convenience",
    },
    {
      id: "18",
      name: "Samantha J.",
      rating: 5,
      title: "Always Have One Ready for Craving Emergencies",
      content:
        "I keep Bom Dia GLP-1 handy so I never have to rely on willpower alone.",
      image: customerImage2,
      category: "convenience",
    },
  ];

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <img
          key={i}
          src={i < rating ? starFilled : starEmpty}
          alt="star"
          className="w-[15px] h-[14px]"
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
                  <div className="flex items-center gap-1">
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

        {/* Customer Images */}
        {/* <div className="flex items-start justify-center gap-3 lg:gap-4 overflow-x-auto">
          <div className="flex-shrink-0">
            <img
              src={customerImage1}
              alt="Customer 1"
              className="w-[265px] h-[397px] object-cover rounded-[10px]"
            />
          </div>

          <div className="flex flex-col gap-5 flex-shrink-0">
            <img
              src={customerImage2}
              alt="Customer 2"
              className="w-[265px] h-[397px] object-cover rounded-[10px]"
            />
            <div className="flex justify-center">
              <div className="w-2 h-2 bg-[#0d3063] rounded-[4px]"></div>
            </div>
          </div>

          <div className="flex flex-col gap-5 flex-shrink-0">
            <img
              src={customerImage3}
              alt="Customer 3"
              className="w-[265px] h-[397px] object-cover rounded-[10px]"
            />
            <div className="flex justify-center">
              <div className="w-2 h-2 bg-[#d9d9d9] rounded-[4px]"></div>
            </div>
          </div>

          <div className="flex-shrink-0">
            <img
              src={customerImage4}
              alt="Customer 4"
              className="w-[265px] h-[397px] object-cover rounded-[10px]"
            />
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default TestimonialsSection;
