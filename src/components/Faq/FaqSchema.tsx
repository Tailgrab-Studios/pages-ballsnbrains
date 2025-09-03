import React from 'react';
import { Helmet } from 'react-helmet';

const FaqSchema = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Does this replace my multi-vitamins?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Bom Dia GLP-1 is uniquely crafted to provide specific prebiotic fibers and natural compounds that activate your body's GLP-1 production. While it offers some vitamins and minerals from the Brazilian superfoods, its primary focus is on natural satiety support rather than comprehensive vitamin replacement. Its rich concentration of resistant starch, polyphenols and prebiotic fibers makes it an excellent addition to your morning routine. However, as everyone's needs and health goals are different, it's always best to consult with a healthcare professional."
        }
      },
      {
        "@type": "Question",
        "name": "Has Bom Dia GLP-1 been clinically tested?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! The key ingredients in Bom Dia GLP-1 have been studied in clinical research. We're proud to base our formula on real science that proves the benefits of these Brazilian superfoods."
        }
      },
      {
        "@type": "Question",
        "name": "Can I take this during pregnancy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The natural superfoods in Bom Dia GLP-1 are generally considered safe, but we recommend that you consult with your healthcare provider before adding any supplements to your diet during pregnancy. Your doctor can help provide personalized advice to keep you and your baby safe."
        }
      },
      {
        "@type": "Question",
        "name": "What is the best time of day to take Bom Dia GLP-1?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We recommend taking Bom Dia GLP-1 first thing in the morning on an empty stomach for optimal GLP-1 activation. Mix 1 scoop with water and drink it before breakfast. This timing allows the prebiotic fibers to reach your gut bacteria and begin the fermentation process that triggers GLP-1 production throughout the day."
        }
      },
      {
        "@type": "Question",
        "name": "Can this be used post menopause?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "After menopause, women often experience increased appetite and weight gain due to hormonal changes. Bom Dia GLP-1's unique blend of Brazilian superfoods provides natural appetite control support that can be especially beneficial during this life stage. The GLP-1 activation helps restore natural satiety signals that may have been disrupted by hormonal changes. So... short answer... yes! This is for you."
        }
      },
      {
        "@type": "Question",
        "name": "How is Bom Dia GLP-1 made and where are your superfoods sourced from?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our Brazilian superfoods are sourced directly from premium suppliers in Brazil, known for their superior growing practices without harmful pesticides or GMO, ensuring the cleanest and most natural product possible. Once sourced, the ingredients undergo careful processing to retain maximum nutrients and prebiotic activity. The blending and production of our supplements take place in state-of-the-art, FDA-approved facilities in FL, adhering to the highest safety and quality standards."
        }
      },
      {
        "@type": "Question",
        "name": "How many servings per container?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Each container provides 30 servings of Bom Dia GLP-1. Take 1 scoop daily mixed with water for a full month's supply of natural appetite control."
        }
      },
      {
        "@type": "Question",
        "name": "What's the difference between Bom Dia GLP-1 and other appetite control supplements on the market?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Bom Dia GLP-1 was formulated to fill a gap that synthetic appetite suppressants and generic fiber supplements could not address. We focus 100% on activating your body's natural GLP-1 production using authentic Brazilian superfoods. This morning ritual includes exactly what your gut good bacteria need to produce natural satiety hormones without any synthetic stimulants, fillers, or artificial ingredients."
        }
      },
      {
        "@type": "Question",
        "name": "Is there any dairy, gluten, or soy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. Bom Dia GLP-1 does NOT contain any major allergens. 100% natural, gluten free, non GMO and no soy. Bear in mind: This IS vegan friendly, made entirely from plant-based Brazilian superfoods."
        }
      },
      {
        "@type": "Question",
        "name": "Will Bom Dia GLP-1 upset my stomach?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Bom Dia GLP-1 was designed to improve your gut health and digestion. Most people can enjoy it with no issues. The prebiotic fibers actually feed your beneficial gut bacteria, which improves digestive health over time."
        }
      },
      {
        "@type": "Question",
        "name": "If I have a medical condition, can I take Bom Dia GLP-1?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Even though all our ingredients are 100% Natural, Organic, Soy & Gluten-Free, you still want to consult with your doctor prior to taking Bom Dia GLP-1 if you have a medical condition."
        }
      },
      {
        "@type": "Question",
        "name": "What if I don't like how I feel or don't feel like it's working?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "While this is rare, we have a 60-day 100% money-back guarantee for this exact reason. Our goal is to help you achieve natural appetite control and make your weight loss journey a lot easier, not to sell you something and leave you hanging. Try Bom Dia GLP-1 risk-free and if you don't feel the appetite control benefits for any reason, just let us know and we'll handle it from there. To be eligible for a refund, your order must be within 60 days from the purchase date and your product must be shipped back. Only your most recent order qualifies for a refund (not all orders over time)."
        }
      }
    ]
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>
    </Helmet>
  );
};

export default FaqSchema;