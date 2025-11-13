import UsefulLinks from "./UsefulLinks";
import Certificates from "./Certificates";

const Footer = () => {
  return (
    <div className="flex bg-[#141414]">
      <div className="flex flex-col gap-4 mx-auto w-full max-w-7xl text-white text-center text-sm p-6">
        <p className="">
          {" "}
          © {new Date().getFullYear()} Balls and Brains | All Rights Reserved
        </p>

        <p className="">
          Not evaluated by FDA. Not intended to diagnose, treat, cure, or
          prevent disease. Consult physician. We recommend baseline testosterone
          testing.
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
