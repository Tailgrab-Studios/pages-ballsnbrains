import { FooterColumn } from "@/sections/Footer/components/FooterColumn";
import balls_112_png from "@/assets/images/balls-assets/112.png";
import balls_icon_58_svg from "@/assets/images/balls-assets/icon-58.svg";

export const FooterContent = () => {
  return (
    <div className="text-[15px] items-start box-border caret-transparent gap-x-1 flex flex-wrap leading-[27px] list-none gap-y-2.5 mb-5 md:text-base md:gap-x-2 md:leading-[28.8px] md:gap-y-[60px] md:mb-0">
      <FooterColumn
        variant="logo"
        logoUrl={balls_112_png}
      />
      <FooterColumn
        variant="policy"
        title="Our Policy"
        links={[
          {
            text: "Privacy Policy",
            href: "/policies/privacy-policy",
            isFirst: true,
          },
          { text: "Terms of Service", href: "/policies/terms-of-service" },
          { text: "Refund Policy", href: "/policies/refund-policy" },
          { text: "Shipping Policy", href: "/policies/shipping-policy" },
          { text: "Payment Policy", href: "/pages/payment-policy" },
        ]}
      />
      <FooterColumn
        variant="quickLinks"
        title="Quick links"
        links={[
          { text: "About Us", href: "/pages/about-us", isFirst: true },
          { text: "Contact", href: "/pages/contact" },
          { text: "FAQs", href: "/pages/faqs" },
          {
            text: "Track Your Order",
            href: "https://hugterra.com/apps/parcelpanel",
          },
        ]}
      />
      <FooterColumn
        variant="contact"
        title="Need Help?"
        contactInfo={{
          address: "16192 Coastal Hwy, Lewes, Delaware, 19958, United States",
          email: "contact@hugterra.com",
          phone: "+1 (850) 741-7513",
          businessDays: "Mon-Fri, 9:00 am to 5:00 pm ",
        }}
      />
      <FooterColumn
        variant="newsletter"
        title="Newsletter"
        newsletterDescription="Stay up to date with the new collections, products and exclusive offers."
        newsletterIconUrl={balls_icon_58_svg}
      />
    </div>
  );
};
