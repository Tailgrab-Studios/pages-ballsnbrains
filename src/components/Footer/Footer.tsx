import UsefulLinks from "./UsefulLinks";
import Certificates from "./Certificates";
import Logo from "@/assets/images/logo-balls.svg";

const Footer = () => {
  return (
    <div className="flex bg-[#141414]">
      <div className="flex flex-col gap-4 mx-auto w-full max-w-7xl text-white text-center text-sm p-6">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-8 max-w-[182px] mx-auto">
            <img src={Logo} alt="Logo" />
          </div>
          <p className="text-gray-400 text-lg mb-6">
            Still have questions? Email us at{" "}
            <a
              href="mailto:support@ballsnbrains.com"
              className="text-[#C49A43] hover:underline"
            >
              support@ballsnbrains.com
            </a>{" "}
            or Call:{" "}
            <a
              href="tel:+18883571447"
              className="text-[#C49A43] hover:underline"
            >
              +18883571447
            </a>
          </p>
        </div>
        <p className="text-gray-400">
          {" "}
          © {new Date().getFullYear()} Balls and Brains | All Rights Reserved
        </p>

        <p className="text-gray-400">
          Not evaluated by FDA. Not intended to diagnose, treat, cure, or
          prevent disease. Consult physician. We recommend baseline testosterone
          testing.
        </p>

        {/* Compliance Facebook + Google */}
        <p className="text-gray-400">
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
