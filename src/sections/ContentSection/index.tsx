export const ContentSection = () => {
  return (
    <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
      <div className="text-[15px] bg-slate-100 box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <div className="relative text-[15px] items-center box-border caret-transparent flex flex-col-reverse justify-between leading-[27px] max-w-[1400px] text-right z-0 mx-auto p-0 md:text-base md:flex-row-reverse md:leading-[28.8px] md:px-[50px] md:py-[60px]">
          <div className="text-[15px] box-border caret-transparent leading-[27px] text-left w-full px-5 py-[30px] md:text-base md:leading-[28.8px] md:w-3/5 md:px-10 md:py-0">
            <div className="text-[15px] box-border caret-transparent leading-[27px] mb-8 md:text-base md:leading-[28.8px]">
              <h2 className="relative text-neutral-900 text-[22px] font-bold box-border caret-transparent leading-8 md:text-3xl md:leading-10 after:accent-auto after:bg-neutral-300 after:bottom-[-30px] after:box-border after:caret-transparent after:text-neutral-900 after:block after:text-[22px] after:not-italic after:normal-nums after:font-bold after:h-px after:tracking-[0.6px] after:leading-8 after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-left after:indent-[0px] after:normal-case after:visible after:w-[75px] after:mx-auto after:my-[15px] after:border-separate after:left-0 after:font-poppins after:md:text-3xl after:md:leading-10">
                Eliminate{" "}
                <b className="text-red-400 text-[22px] font-black box-border caret-transparent leading-8 md:text-3xl md:leading-10">
                  {" "}
                  Neck Pain
                </b>
                at Home
              </h2>
            </div>
            <div className="text-neutral-700 text-lg font-medium box-border caret-transparent tracking-[normal] leading-6">
              Years of{" "}
              <u className="box-border caret-transparent underline">
                hard work, prolonged sitting &amp; bad posture apply damaging
                tension to our cervical spine
              </u>
              , which deteriorates the healthy curve in our neck. This causes
              our cervical discs to{" "}
              <span className="text-red-400 box-border caret-transparent">
                <strong className="font-bold box-border caret-transparent">
                  squeeze out of place &amp; put pressure on the nearby nerves
                </strong>
              </span>
              , leading to that excruciating pain in the neck, shoulder, upper
              back and arms, and even causing TMJ and tension headaches.
              <p className="box-border caret-transparent">
                <br className="box-border caret-transparent" />
                Laying down on the Hugterra Massager for{" "}
                <u className="box-border caret-transparent underline">
                  just 15 minutes a day
                </u>
                progressively{" "}
                <b className="text-sky-700 font-bold box-border caret-transparent">
                  improves blood circulation, relaxes the tight muscles,
                  restores the natural curvature of the neck and eliminates neck
                  pain
                </b>
                by using the combined power of massage, stretching, EMS and
                heating.
              </p>
              <p className="box-border caret-transparent">
                <br className="box-border caret-transparent" />
                This{" "}
                <b className="text-sky-700 font-bold box-border caret-transparent">
                  releases painful, trapped nerves
                </b>
                from under the pressure of herniated discs, leaving you with a
                healthy neck &amp; a smile on your face. Forever.
              </p>
            </div>
            <div className="text-[15px] box-border caret-transparent gap-x-3 flex leading-[27px] max-w-full gap-y-3 w-full mt-[15px] md:text-base md:leading-[28.8px] md:max-w-[60%]">
              <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                <img
                  src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/25.svg"
                  className="text-[15px] box-border caret-transparent leading-[27px] align-text-bottom md:text-base md:leading-[28.8px]"
                />
              </div>
              <div className="text-neutral-700 text-base box-border caret-transparent tracking-[normal] leading-6">
                <i className="italic box-border caret-transparent">
                  91% of users reported{" "}
                  <b className="text-sky-700 font-bold box-border caret-transparent">
                    reduced neck pain
                  </b>
                  from the first session
                </i>
              </div>
            </div>
          </div>
          <video
            playsinline="playsinline"
            loop="loop"
            muted="muted"
            autoplay="autoplay"
            preload="metadata"
            poster="https://c.animaapp.com/mlgoj96l5DcjEk/assets/94.jpg"
            className="text-[15px] box-border caret-transparent leading-[27px] w-full rounded-none md:text-base md:leading-[28.8px] md:w-2/5 md:rounded-[5px]"
          >
            <source
              src="https://hugterra.com/cdn/shop/videos/c/vp/0bcf78cf5989471595d9b718945106cf/0bcf78cf5989471595d9b718945106cf.HD-1080p-3.3Mbps-34144280.mp4?v=0"
              type="video/mp4"
              className="text-black text-base caret-transparent tracking-[normal] leading-[normal] text-start font-times_new_roman"
            />
            <img
              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/94.jpg"
              className="text-black text-base caret-transparent tracking-[normal] leading-[normal] text-start font-times_new_roman"
            />
          </video>
        </div>
      </div>
    </section>
  );
};
