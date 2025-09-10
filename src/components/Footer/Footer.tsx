import UsefulLinks from "./UsefulLinks";
import Certificates from "./Certificates";

const Footer = () => {
  return (
    <div className="flex bg-primary">
      <div className="flex flex-col gap-4 mx-auto w-full max-w-7xl text-white text-center text-sm p-6">
        <p className="">
          {" "}
          © {new Date().getFullYear()} Hello Ipanema | All Rights Reserved
        </p>

        <p className="">
          These statements have not been approved by the Food and Drug
          Administration. This product is not intended to diagnose, treat, cure,
          or prevent any disease. Testimonials found at helloipanema.com are
          unverified results, and may not reflect the typical purchaser's
          experience, may not apply to the average person and are not intended
          to represent or guarantee that anyone will achieve the same or similar
          results.
        </p>

        <p>
          Information on the Hello Ipanema site is provided for informational
          purposes only. It is not meant to substitute for medical advice from
          your physician or other medical professional. You should not use the
          information contained here in for diagnosing or treating a health
          problem or disease, or prescribing any medication. Carefully read all
          product documentation. If you have or suspect that you have a medical
          problem, promptly contact your regular health care provider.
        </p>

        {/* Compliance Facebook + Google */}
        <p>
          This site is not part of the Facebook website or Meta Inc.
          Additionally, this site is NOT endorsed by Facebook in any way.
          FACEBOOK is a registered trademark of FACEBOOK, Inc.
        </p>

        <UsefulLinks />
        <Certificates />
      </div>
    </div>
  );
};

export default Footer;
