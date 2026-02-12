export type FooterColumnProps = {
  variant: "logo" | "policy" | "quickLinks" | "contact" | "newsletter";
  logoUrl?: string;
  title?: string;
  links?: Array<{
    text: string;
    href: string;
    isFirst?: boolean;
  }>;
  contactInfo?: {
    address: string;
    email: string;
    phone: string;
    businessDays: string;
  };
  newsletterDescription?: string;
  newsletterIconUrl?: string;
};

export const FooterColumn = (props: FooterColumnProps) => {
  if (props.variant === "logo") {
    return (
      <div className="text-[15px] box-border caret-transparent grow leading-[27px] max-w-full w-full md:text-base md:leading-[28.8px] md:w-[calc(25%_-_6px)] shrink-0">
        <img
          src={props.logoUrl}
          className="text-[15px] box-border caret-transparent h-[30px] leading-[27px] max-w-40 w-full md:text-base md:h-[35px] md:leading-[28.8px]"
        />
      </div>
    );
  }

  if (props.variant === "policy" || props.variant === "quickLinks") {
    return (
      <div className="text-[15px] box-border caret-transparent grow leading-[27px] max-w-full w-full md:text-base md:leading-[28.8px] md:w-[calc(25%_-_6px)] shrink-0">
        <h2 className="text-white text-base font-semibold box-border caret-transparent leading-[20.8px] mb-2.5 md:text-lg md:leading-[23.4px] md:mb-5">
          {props.title}
        </h2>
        <ul className="text-[15px] box-border caret-transparent leading-[27px] mb-5 pl-0 md:text-base md:leading-[28.8px] md:mb-0">
          {props.links?.map((link, index) => (
            <li
              key={index}
              className={`text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px] ${index < props.links!.length - 1 ? "mr-0 md:mr-[15px]" : ""}`}
            >
              <a
                href={link.href}
                className={
                  link.isFirst
                    ? "text-zinc-400 text-base items-center box-border caret-transparent flex leading-[28.8px] underline-offset-[3px] mb-2 pb-0 md:inline-block md:mb-0 md:pb-[5px]"
                    : "text-zinc-400 text-base items-center box-border caret-transparent flex leading-[28.8px] underline-offset-[3px] mb-2 py-0 md:inline-block md:mb-0 md:py-[5px]"
                }
              >
                {link.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (props.variant === "contact") {
    return (
      <div className="text-[15px] box-border caret-transparent grow leading-[27px] max-w-full w-full md:text-base md:leading-[28.8px] md:w-[calc(25%_-_6px)] shrink-0">
        <h2 className="text-white text-base font-semibold box-border caret-transparent leading-[20.8px] mb-2.5 md:text-lg md:leading-[23.4px] md:mb-5">
          {props.title}
        </h2>
        <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px] mb-5 md:mb-0 after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-white/80 after:block after:text-[15px] after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[27px] after:list-outside after:list-none after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-poppins after:md:text-base after:md:leading-[28.8px]">
          <p className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
            Address: {props.contactInfo?.address}
          </p>
          <p className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
            Email: {props.contactInfo?.email}
          </p>
          <p className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
            Phone Number: {props.contactInfo?.phone}
          </p>
          <p className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
            Business Days: {props.contactInfo?.businessDays}
          </p>
        </div>
      </div>
    );
  }

  if (props.variant === "newsletter") {
    return (
      <div className="text-[15px] box-border caret-transparent grow leading-[27px] max-w-full w-full md:text-base md:leading-[28.8px] md:w-[calc(25%_-_6px)] items-start gap-x-[30px] flex basis-full flex-col shrink justify-normal gap-y-[30px] md:items-end md:gap-x-2.5 md:basis-auto md:flex-row md:shrink-0 md:justify-center md:gap-y-2.5">
        <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px] hidden flex-col grow h-full justify-center text-left md:flex-row md:justify-normal">
          <h2 className="text-white text-base font-semibold box-border caret-transparent leading-[20.8px] mb-2.5 md:text-lg md:leading-[23.4px] md:mb-5">
            {props.title}
          </h2>
          <div className="text-[15px] box-border caret-transparent leading-[27px] mb-5 md:text-base md:leading-[28.8px]">
            {props.newsletterDescription}
          </div>
          <form className="relative text-[15px] items-start box-border caret-transparent flex flex-col justify-center leading-[27px] max-w-none w-full mx-0 md:text-base md:leading-[28.8px] md:max-w-[360px] md:mx-auto">
            <input
              type="hidden"
              name="form_type"
              value="customer"
              className="text-black text-[13.3333px] bg-transparent box-border caret-transparent hidden tracking-[normal] leading-[normal] text-start p-0 font-arial"
            />
            <input
              type="hidden"
              name="utf8"
              value="✓"
              className="text-black text-[13.3333px] bg-transparent box-border caret-transparent hidden tracking-[normal] leading-[normal] text-start p-0 font-arial"
            />
            <input
              type="hidden"
              name="contact[tags]"
              value="newsletter"
              className="text-black text-[13.3333px] bg-transparent box-border caret-transparent hidden tracking-[normal] leading-[normal] text-start p-0 font-arial"
            />
            <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-[360px] w-full md:text-base md:leading-[28.8px]">
              <div className="relative text-[15px] box-border caret-transparent flex leading-[27px] w-full z-0 md:text-base md:leading-[28.8px] before:accent-auto before:shadow-[rgba(45,49,66,0)_0px_4px_5px_0px] before:box-border before:caret-transparent before:text-white/80 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:tracking-[0.6px] before:leading-[27px] before:list-outside before:list-none before:pointer-events-none before:absolute before:text-left before:indent-[0px] before:normal-case before:visible before:z-[-1] before:border-separate before:inset-0 before:font-poppins before:md:text-base before:md:leading-[28.8px] after:accent-auto after:shadow-[rgba(255,255,255,0.55)_0px_0px_0px_1px] after:box-border after:caret-transparent after:text-white/80 after:block after:text-[15px] after:not-italic after:normal-nums after:font-normal after:tracking-[0.6px] after:leading-[27px] after:list-outside after:list-none after:pointer-events-none after:absolute after:text-left after:indent-[0px] after:normal-case after:visible after:z-[1] after:border after:border-separate after:border-solid after:border-transparent after:inset-px after:font-poppins after:md:text-base after:md:leading-[28.8px]">
                <input
                  type="email"
                  name="contact[email]"
                  value=""
                  placeholder="Email"
                  className="relative text-white text-base bg-slate-800 box-border caret-transparent block grow h-[45px] tracking-[0.4px] leading-6 min-h-0.5 min-w-[72px] w-full m-px pl-[15px] pr-[50px] py-[15px]"
                />
                <label className="absolute text-base box-border caret-transparent block tracking-[1px] leading-6 pointer-events-none left-[21px] top-[11px]">
                  Email
                </label>
                <button
                  type="submit"
                  name="commit"
                  aria-label="Subscribe"
                  className="absolute text-[13.3333px] items-center bg-transparent caret-transparent flex h-full justify-center tracking-[normal] leading-[normal] text-center w-11 z-[2] overflow-hidden p-0 right-px top-0 font-arial"
                >
                  <img
                    src={props.newsletterIconUrl}
                    alt="Icon"
                    className="box-border caret-transparent h-[25px] w-[15px]"
                  />
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return null;
};
