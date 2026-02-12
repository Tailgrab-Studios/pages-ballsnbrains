import { type ReactNode } from "react";

export interface Review {
  id: string;
  author: {
    initials: string;
    name: string;
  };
  product: {
    name: string;
    url: string;
  };
  recommend: boolean;
  rating: number;
  title: string;
  content: ReactNode;
  helpfulCount: number;
  unhelpfulCount: number;
  hasMedia: boolean;
  expandedOnDesktop?: boolean;
}

export const reviewsData: Review[] = [
  {
    id: "review-1",
    author: {
      initials: "MD",
      name: "Mike_Denver",
    },
    product: {
      name: "Balls & Brains™ Testosterone Coffee",
      url: "/products/hms",
    },
    recommend: true,
    rating: 5,
    title: "Works, but be realistic with expectations",
    content: (
      <>
        <p className="box-border caret-transparent leading-[25.2px] mb-1">
          Writing this after 10 weeks so hopefully this helps someone decide. I'm a 42-year-old software engineer so yeah, desk job = terrible posture, high stress, too much coffee.
        </p>
        <p className="box-border caret-transparent leading-[25.2px] mb-1">
          <strong>PROS:</strong>
        </p>
        <ul className="list-disc pl-5 mb-1">
          <li>Energy is SMOOTH. No jitters, no crash at 2pm. This alone was worth it for me.</li>
          <li>Tastes legitimately good. Not "good for a health drink." Just good.</li>
          <li>Morning wood came back around week 3 (hadn't had that in 18 months).</li>
          <li>Visible body composition changes around week 7—leaner waist, more definition.</li>
          <li>Got blood work: T went from 395 to 618 in 8 weeks. Doctor was shocked.</li>
        </ul>
        <p className="box-border caret-transparent leading-[25.2px] mb-1">
          <strong>CONS:</strong>
        </p>
        <ul className="list-disc pl-5 mb-1">
          <li>First 3 days had mild headaches (caffeine withdrawal from quitting regular coffee).</li>
          <li>Not cheap, but you're replacing coffee + multiple supplements so it evens out.</li>
          <li>Takes 4-6 weeks to see FULL results. Not overnight magic.</li>
        </ul>
        <p className="box-border caret-transparent leading-[25.2px]">
          <strong>REALISTIC RESULTS:</strong> If you're expecting to go from dad bod to shredded in 2 weeks, this isn't it. But if you commit for 8-12 weeks, track your progress, and combine with decent sleep/exercise? This absolutely works. I feel like I did at 32. No exaggeration.
        </p>
      </>
    ),
    helpfulCount: 142,
    unhelpfulCount: 0,
    hasMedia: true,
    expandedOnDesktop: true,
  },
  {
    id: "review-jennifer",
    author: {
      initials: "JM",
      name: "Jennifer_M",
    },
    product: {
      name: "Balls & Brains™ Testosterone Coffee",
      url: "/products/hms",
    },
    recommend: true,
    rating: 5,
    title: "Bought this for my husband and he's a different person",
    content: (
      <>
        <p className="box-border caret-transparent leading-[25.2px] mb-1">
          My husband is 46 and has been struggling with low energy and low sex drive for 2+ years. He tried testosterone pills, nothing worked. I found this and convinced him to try it.
        </p>
        <p className="box-border caret-transparent leading-[25.2px] mb-1">
          Week 1: He stopped complaining about being tired all the time. Week 3: He initiated intimacy for the first time in months (and everything worked great). Week 8: He looks leaner, more energized, and honestly more confident.
        </p>
        <p className="box-border caret-transparent leading-[25.2px]">
          He says it tastes great (he gets the vanilla flavor). Best $150 we've spent in a long time. Highly recommend for any woman whose husband is "just tired all the time."
        </p>
      </>
    ),
    helpfulCount: 89,
    unhelpfulCount: 0,
    hasMedia: true,
  },
  {
    id: "review-5",
    author: {
      initials: "JJ",
      name: "Jess_J",
    },
    product: {
      name: "Balls & Brains™ Testosterone Coffee",
      url: "/products/hms",
    },
    recommend: true,
    rating: 5,
    title: "Skeptical engineer approved",
    content: (
      <>
        <p className="box-border caret-transparent leading-[25.2px] mb-1">
          I research EVERYTHING before buying. Read all the studies on Tongkat Ali, Ashwagandha, Fadogia. The doses in this check out—these are actual clinical doses, not pixie dust.
        </p>
        <p className="box-border caret-transparent leading-[25.2px] mb-1">
          Been using for 12 weeks. Testosterone went from 410 to 695. Libido is back. Energy is sustained all day. Recovery from workouts is way faster.
        </p>
        <p className="box-border caret-transparent leading-[25.2px] mb-1">
          Only complaint: wish I'd bought the 6-month supply from the start to get the better price. Oh well. Already subscribed.
        </p>
        <p className="box-border caret-transparent leading-[25.2px]">
          <strong>If you're analytical like me, just look at the actual studies cited on the ingredient page. The science is solid.</strong>
        </p>
      </>
    ),
    helpfulCount: 67,
    unhelpfulCount: 0,
    hasMedia: true,
  },
  {
    id: "review-3",
    author: {
      initials: "GC",
      name: "George_C",
    },
    product: {
      name: "Balls & Brains™ Testosterone Coffee",
      url: "/products/hms",
    },
    recommend: true,
    rating: 4,
    title: "Good product, slightly expensive",
    content: (
      <>
        <p className="box-border caret-transparent leading-[25.2px] mb-1">
          Works as advertised. Energy is great, focus is sharp, libido improved noticeably. Lost about 12 pounds of belly fat in 8 weeks without changing my diet.
        </p>
        <p className="box-border caret-transparent leading-[25.2px] mb-1">
          Only giving 4 stars because $50/month feels steep compared to regular coffee. But then again, I was spending $40/month on separate Tongkat Ali and Ashwagandha anyway, so it actually saves money.
        </p>
        <p className="box-border caret-transparent leading-[25.2px]">
          Tastes good. No complaints on quality. Just wish it was cheaper.
        </p>
      </>
    ),
    helpfulCount: 53,
    unhelpfulCount: 0,
    hasMedia: true,
  },
  {
    id: "review-4",
    author: {
      initials: "GJ",
      name: "Gabriel_J",
    },
    product: {
      name: "Balls & Brains™ Testosterone Coffee",
      url: "/products/hms",
    },
    recommend: true,
    rating: 5,
    title: "Avoided TRT thanks to this",
    content: (
      <>
        <p className="box-border caret-transparent leading-[25.2px] mb-1">
          My endocrinologist wanted me on testosterone replacement at age 44. I was at 335 ng/dL. I asked if I could try natural optimization first. He said fine, retest in 3 months.
        </p>
        <p className="box-border caret-transparent leading-[25.2px] mb-1">
          Bought the 3-month supply. Drank it every morning. Tracked everything.
        </p>
        <p className="box-border caret-transparent leading-[25.2px] mb-1">
          Retested at 12 weeks: 698 ng/dL.
        </p>
        <p className="box-border caret-transparent leading-[25.2px] mb-1">
          My doctor literally asked if I was lying about not using TRT. Showed him the product. He wrote down the name.
        </p>
        <p className="box-border caret-transparent leading-[25.2px]">
          I'm not exaggerating when I say this saved me from a lifetime of injections. Worth every single penny.
        </p>
      </>
    ),
    helpfulCount: 201,
    unhelpfulCount: 0,
    hasMedia: true,
  },
];
