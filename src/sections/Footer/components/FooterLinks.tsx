export const FooterLinks = () => {
  return (
    <ul className="text-[15px] box-border caret-transparent flex flex-wrap justify-center leading-[27px] list-none pl-0 md:text-base md:flex-nowrap md:justify-normal md:leading-[28.8px]">
      <li className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <a
          href="/policies/privacy-policy"
          className="relative text-zinc-400 text-base font-semibold box-border caret-transparent inline-block leading-[28.8px] underline-offset-[3px] pl-[15px] after:accent-auto after:bg-zinc-400 after:box-border after:caret-transparent after:text-zinc-400 after:block after:text-base after:not-italic after:normal-nums after:font-semibold after:h-[19px] after:tracking-[0.6px] after:leading-[28.8px] after:list-outside after:list-none after:pointer-events-auto after:absolute after:right-[-9px] after:text-center after:indent-[0px] after:normal-case after:visible after:w-0.5 after:border-separate after:top-[5px] after:font-montserrat"
        >
          Privacy Policy
        </a>
      </li>
      <li className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <a
          href="/policies/terms-of-service"
          className="relative text-zinc-400 text-base font-semibold box-border caret-transparent inline-block leading-[28.8px] underline-offset-[3px] pl-[15px] after:accent-auto after:bg-zinc-400 after:box-border after:caret-transparent after:text-zinc-400 after:block after:text-base after:not-italic after:normal-nums after:font-semibold after:h-[19px] after:tracking-[0.6px] after:leading-[28.8px] after:list-outside after:list-none after:pointer-events-auto after:absolute after:right-[-9px] after:text-center after:indent-[0px] after:normal-case after:visible after:w-0.5 after:border-separate after:top-[5px] after:font-montserrat"
        >
          Terms Of Service
        </a>
      </li>
      <li className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <a
          href="/policies/refund-policy"
          className="relative text-zinc-400 text-base font-semibold box-border caret-transparent inline-block leading-[28.8px] underline-offset-[3px] pl-[15px]"
        >
          Returns Policy
        </a>
      </li>
    </ul>
  );
};
