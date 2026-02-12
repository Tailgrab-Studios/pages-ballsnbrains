export const ThumbnailSlider = () => {
  return (
    <div className="relative text-[15px] items-center box-border caret-transparent flex leading-[27px] ml-[-15px] mr-[-15px] md:text-base md:leading-[28.8px] md:mx-0">
      <button
        type="button"
        name="previous"
        aria-label="Slide left"
        className="text-[13.3333px] items-center bg-white shadow-[rgba(0,0,0,0.08)_0px_1px_1px_0px,rgba(0,0,0,0.06)_0px_1px_5px_0px] caret-transparent hidden h-10 justify-center tracking-[normal] leading-[normal] min-h-0 min-w-0 text-center w-[25px] rounded-[50%] font-arial md:shadow-none md:flex md:min-h-[auto] md:min-w-[auto]"
      >
        <img
          src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-26.svg"
          alt="Icon"
          className="text-neutral-900/80 box-border caret-transparent inline h-3 transform-none md:text-neutral-900/30 md:block md:h-2 md:rotate-90"
        />
      </button>
      <ul className="relative text-[15px] box-border caret-transparent gap-x-2.5 flex basis-[0%] grow grid-cols-none leading-[27px] gap-y-2.5 scroll-smooth overflow-auto p-[5px] scroll-pl-0 md:text-base md:grid-cols-[repeat(6,1fr)] md:leading-[28.8px] md:scroll-pl-[5px]">
        <li className="relative text-[15px] box-border caret-transparent shrink-0 h-full leading-[27px] snap-start w-[60px] md:text-base md:h-auto md:leading-[28.8px] md:w-[calc(16.5%_-_8px)] before:accent-auto before:box-border before:caret-transparent before:text-neutral-900/80 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:tracking-[0.6px] before:leading-[27px] before:list-outside before:list-none before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:pb-[100%] before:border-separate before:font-poppins before:md:text-base before:md:leading-[28.8px]">
          <button
            aria-label="Load image 1 in gallery view"
            className="absolute text-neutral-900 text-[13.3333px] bg-transparent shadow-none caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-[60px] border border-neutral-900/10 overflow-hidden p-0 rounded-[4%] border-solid left-0 top-0 font-arial md:shadow-[rgb(18,18,18)_0px_0px_0px_1px] md:w-full md:border-neutral-900"
          >
            <img
              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/58.jpg"
              alt="Hugterra™ Massager"
              sizes="(min-width: 1400px) calc((845 - 4rem) / 4),
          (min-width: 990px) calc((65.0vw - 4rem) / 4),
          (min-width: 750px) calc((100vw - 15rem) / 8),
          calc((100vw - 8rem) / 3)"
              className="aspect-[auto_416_/_416] box-border caret-transparent h-full object-cover pointer-events-none w-full"
            />
          </button>
        </li>
        <li className="relative text-[15px] box-border caret-transparent shrink-0 h-full leading-[27px] snap-start w-[60px] md:text-base md:h-auto md:leading-[28.8px] md:w-[calc(16.5%_-_8px)] before:accent-auto before:box-border before:caret-transparent before:text-neutral-900/80 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:tracking-[0.6px] before:leading-[27px] before:list-outside before:list-none before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:pb-[100%] before:border-separate before:font-poppins before:md:text-base before:md:leading-[28.8px]">
          <button
            aria-label="Load image 2 in gallery view"
            className="absolute text-neutral-900 text-[13.3333px] bg-transparent caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-[60px] border border-neutral-900/10 overflow-hidden p-0 rounded-[4%] border-solid left-0 top-0 font-arial md:w-full"
          >
            <img
              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/67.jpg"
              alt="Hugterra™ Massager"
              sizes="(min-width: 1400px) calc((845 - 4rem) / 4),
          (min-width: 990px) calc((65.0vw - 4rem) / 4),
          (min-width: 750px) calc((100vw - 15rem) / 8),
          calc((100vw - 8rem) / 3)"
              className="aspect-[auto_416_/_416] box-border caret-transparent h-full object-cover pointer-events-none w-full"
            />
          </button>
        </li>
        <li className="relative text-[15px] box-border caret-transparent shrink-0 h-full leading-[27px] snap-start w-[60px] md:text-base md:h-auto md:leading-[28.8px] md:w-[calc(16.5%_-_8px)] before:accent-auto before:box-border before:caret-transparent before:text-neutral-900/80 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:tracking-[0.6px] before:leading-[27px] before:list-outside before:list-none before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:pb-[100%] before:border-separate before:font-poppins before:md:text-base before:md:leading-[28.8px]">
          <button
            aria-label="Load image 3 in gallery view"
            className="absolute text-neutral-900 text-[13.3333px] bg-transparent caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-[60px] border border-neutral-900/10 overflow-hidden p-0 rounded-[4%] border-solid left-0 top-0 font-arial md:w-full"
          >
            <img
              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/68.jpg"
              alt="Hugterra™ Massager"
              sizes="(min-width: 1400px) calc((845 - 4rem) / 4),
          (min-width: 990px) calc((65.0vw - 4rem) / 4),
          (min-width: 750px) calc((100vw - 15rem) / 8),
          calc((100vw - 8rem) / 3)"
              className="aspect-[auto_416_/_416] box-border caret-transparent h-full object-cover pointer-events-none w-full"
            />
          </button>
        </li>
        <li className="relative text-[15px] box-border caret-transparent shrink-0 h-full leading-[27px] snap-start w-[60px] md:text-base md:h-auto md:leading-[28.8px] md:w-[calc(16.5%_-_8px)] before:accent-auto before:box-border before:caret-transparent before:text-neutral-900/80 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:tracking-[0.6px] before:leading-[27px] before:list-outside before:list-none before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:pb-[100%] before:border-separate before:font-poppins before:md:text-base before:md:leading-[28.8px]">
          <button
            aria-label="Load image 4 in gallery view"
            className="absolute text-neutral-900 text-[13.3333px] bg-transparent caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-[60px] border border-neutral-900/10 overflow-hidden p-0 rounded-[4%] border-solid left-0 top-0 font-arial md:w-full"
          >
            <img
              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/74.jpg"
              alt="Hugterra™ Massager"
              sizes="(min-width: 1400px) calc((845 - 4rem) / 4),
          (min-width: 990px) calc((65.0vw - 4rem) / 4),
          (min-width: 750px) calc((100vw - 15rem) / 8),
          calc((100vw - 8rem) / 3)"
              className="aspect-[auto_416_/_416] box-border caret-transparent h-full object-cover pointer-events-none w-full"
            />
          </button>
        </li>
        <li className="relative text-[15px] box-border caret-transparent shrink-0 h-full leading-[27px] snap-start w-[60px] md:text-base md:h-auto md:leading-[28.8px] md:w-[calc(16.5%_-_8px)] before:accent-auto before:box-border before:caret-transparent before:text-neutral-900/80 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:tracking-[0.6px] before:leading-[27px] before:list-outside before:list-none before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:pb-[100%] before:border-separate before:font-poppins before:md:text-base before:md:leading-[28.8px]">
          <button
            aria-label="Load image 5 in gallery view"
            className="absolute text-neutral-900 text-[13.3333px] bg-transparent caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-[60px] border border-neutral-900/10 overflow-hidden p-0 rounded-[4%] border-solid left-0 top-0 font-arial md:w-full"
          >
            <img
              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/75.jpg"
              alt="Hugterra™ Massager"
              sizes="(min-width: 1400px) calc((845 - 4rem) / 4),
          (min-width: 990px) calc((65.0vw - 4rem) / 4),
          (min-width: 750px) calc((100vw - 15rem) / 8),
          calc((100vw - 8rem) / 3)"
              className="aspect-[auto_416_/_416] box-border caret-transparent h-full object-cover pointer-events-none w-full"
            />
          </button>
        </li>
        <li className="relative text-[15px] box-border caret-transparent shrink-0 h-full leading-[27px] snap-start w-[60px] md:text-base md:h-auto md:leading-[28.8px] md:w-[calc(16.5%_-_8px)] before:accent-auto before:box-border before:caret-transparent before:text-neutral-900/80 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:tracking-[0.6px] before:leading-[27px] before:list-outside before:list-none before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:pb-[100%] before:border-separate before:font-poppins before:md:text-base before:md:leading-[28.8px]">
          <button
            aria-label="Load image 6 in gallery view"
            className="absolute text-neutral-900 text-[13.3333px] bg-transparent caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-[60px] border border-neutral-900/10 overflow-hidden p-0 rounded-[4%] border-solid left-0 top-0 font-arial md:w-full"
          >
            <img
              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/76.jpg"
              alt="Hugterra™ Massager"
              sizes="(min-width: 1400px) calc((845 - 4rem) / 4),
          (min-width: 990px) calc((65.0vw - 4rem) / 4),
          (min-width: 750px) calc((100vw - 15rem) / 8),
          calc((100vw - 8rem) / 3)"
              className="aspect-[auto_416_/_416] box-border caret-transparent h-full object-cover pointer-events-none w-full"
            />
          </button>
        </li>
        <li className="relative text-[15px] box-border caret-transparent shrink-0 h-full leading-[27px] snap-start w-[60px] md:text-base md:h-auto md:leading-[28.8px] md:w-[calc(16.5%_-_8px)] before:accent-auto before:box-border before:caret-transparent before:text-neutral-900/80 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:tracking-[0.6px] before:leading-[27px] before:list-outside before:list-none before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:pb-[100%] before:border-separate before:font-poppins before:md:text-base before:md:leading-[28.8px]">
          <button
            aria-label="Load image 7 in gallery view"
            className="absolute text-neutral-900 text-[13.3333px] bg-transparent caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-[60px] border border-neutral-900/10 overflow-hidden p-0 rounded-[4%] border-solid left-0 top-0 font-arial md:w-full"
          >
            <img
              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/77.jpg"
              alt="Hugterra™ Massager"
              sizes="(min-width: 1400px) calc((845 - 4rem) / 4),
          (min-width: 990px) calc((65.0vw - 4rem) / 4),
          (min-width: 750px) calc((100vw - 15rem) / 8),
          calc((100vw - 8rem) / 3)"
              className="aspect-[auto_416_/_416] box-border caret-transparent h-full object-cover pointer-events-none w-full"
            />
          </button>
        </li>
        <li className="relative text-[15px] box-border caret-transparent shrink-0 h-full leading-[27px] snap-start w-[60px] md:text-base md:h-auto md:leading-[28.8px] md:w-[calc(16.5%_-_8px)] before:accent-auto before:box-border before:caret-transparent before:text-neutral-900/80 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:tracking-[0.6px] before:leading-[27px] before:list-outside before:list-none before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:pb-[100%] before:border-separate before:font-poppins before:md:text-base before:md:leading-[28.8px]">
          <button
            aria-label="Load image 8 in gallery view"
            className="absolute text-neutral-900 text-[13.3333px] bg-transparent caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-[60px] border border-neutral-900/10 overflow-hidden p-0 rounded-[4%] border-solid left-0 top-0 font-arial md:w-full"
          >
            <img
              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/78.jpg"
              alt="Hugterra™ Massager"
              sizes="(min-width: 1400px) calc((845 - 4rem) / 4),
          (min-width: 990px) calc((65.0vw - 4rem) / 4),
          (min-width: 750px) calc((100vw - 15rem) / 8),
          calc((100vw - 8rem) / 3)"
              className="aspect-[auto_416_/_416] box-border caret-transparent h-full object-cover pointer-events-none w-full"
            />
          </button>
        </li>
        <li className="relative text-[15px] box-border caret-transparent shrink-0 h-full leading-[27px] snap-start w-[60px] md:text-base md:h-auto md:leading-[28.8px] md:w-[calc(16.5%_-_8px)] before:accent-auto before:box-border before:caret-transparent before:text-neutral-900/80 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:tracking-[0.6px] before:leading-[27px] before:list-outside before:list-none before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:pb-[100%] before:border-separate before:font-poppins before:md:text-base before:md:leading-[28.8px]">
          <button
            aria-label="Load image 9 in gallery view"
            className="absolute text-neutral-900 text-[13.3333px] bg-transparent caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-[60px] border border-neutral-900/10 overflow-hidden p-0 rounded-[4%] border-solid left-0 top-0 font-arial md:w-full"
          >
            <img
              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/79.jpg"
              alt="Hugterra™ Massager"
              sizes="(min-width: 1400px) calc((845 - 4rem) / 4),
          (min-width: 990px) calc((65.0vw - 4rem) / 4),
          (min-width: 750px) calc((100vw - 15rem) / 8),
          calc((100vw - 8rem) / 3)"
              className="aspect-[auto_416_/_416] box-border caret-transparent h-full object-cover pointer-events-none w-full"
            />
          </button>
        </li>
        <li className="relative text-[15px] box-border caret-transparent shrink-0 h-full leading-[27px] snap-start w-[60px] md:text-base md:h-auto md:leading-[28.8px] md:w-[calc(16.5%_-_8px)] before:accent-auto before:box-border before:caret-transparent before:text-neutral-900/80 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:tracking-[0.6px] before:leading-[27px] before:list-outside before:list-none before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:pb-[100%] before:border-separate before:font-poppins before:md:text-base before:md:leading-[28.8px]">
          <button
            aria-label="Load image 10 in gallery view"
            className="absolute text-neutral-900 text-[13.3333px] bg-transparent caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-[60px] border border-neutral-900/10 overflow-hidden p-0 rounded-[4%] border-solid left-0 top-0 font-arial md:w-full"
          >
            <img
              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/80.jpg"
              alt="Hugterra™ Massager"
              sizes="(min-width: 1400px) calc((845 - 4rem) / 4),
          (min-width: 990px) calc((65.0vw - 4rem) / 4),
          (min-width: 750px) calc((100vw - 15rem) / 8),
          calc((100vw - 8rem) / 3)"
              className="aspect-[auto_416_/_416] box-border caret-transparent h-full object-cover pointer-events-none w-full"
            />
          </button>
        </li>
        <li className="relative text-[15px] box-border caret-transparent shrink-0 h-full leading-[27px] snap-start w-[60px] md:text-base md:h-auto md:leading-[28.8px] md:w-[calc(16.5%_-_8px)] before:accent-auto before:box-border before:caret-transparent before:text-neutral-900/80 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:tracking-[0.6px] before:leading-[27px] before:list-outside before:list-none before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:pb-[100%] before:border-separate before:font-poppins before:md:text-base before:md:leading-[28.8px]">
          <button
            aria-label="Load image 11 in gallery view"
            className="absolute text-neutral-900 text-[13.3333px] bg-transparent caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-[60px] border border-neutral-900/10 overflow-hidden p-0 rounded-[4%] border-solid left-0 top-0 font-arial md:w-full"
          >
            <img
              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/71.jpg"
              alt="Hugterra™ Massager"
              sizes="(min-width: 1400px) calc((845 - 4rem) / 4),
          (min-width: 990px) calc((65.0vw - 4rem) / 4),
          (min-width: 750px) calc((100vw - 15rem) / 8),
          calc((100vw - 8rem) / 3)"
              className="aspect-[auto_416_/_416] box-border caret-transparent h-full object-cover pointer-events-none w-full"
            />
          </button>
        </li>
        <li className="relative text-[15px] box-border caret-transparent shrink-0 h-full leading-[27px] snap-start w-[60px] md:text-base md:h-auto md:leading-[28.8px] md:w-[calc(16.5%_-_8px)] before:accent-auto before:box-border before:caret-transparent before:text-neutral-900/80 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:tracking-[0.6px] before:leading-[27px] before:list-outside before:list-none before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:pb-[100%] before:border-separate before:font-poppins before:md:text-base before:md:leading-[28.8px]">
          <button
            aria-label="Load image 12 in gallery view"
            className="absolute text-neutral-900 text-[13.3333px] bg-transparent caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-[60px] border border-neutral-900/10 overflow-hidden p-0 rounded-[4%] border-solid left-0 top-0 font-arial md:w-full"
          >
            <img
              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/54.jpg"
              alt="Hugterra™ Massager"
              sizes="(min-width: 1400px) calc((845 - 4rem) / 4),
          (min-width: 990px) calc((65.0vw - 4rem) / 4),
          (min-width: 750px) calc((100vw - 15rem) / 8),
          calc((100vw - 8rem) / 3)"
              className="aspect-[auto_416_/_416] box-border caret-transparent h-full object-cover pointer-events-none w-full"
            />
          </button>
        </li>
        <li className="relative text-[15px] box-border caret-transparent shrink-0 h-full leading-[27px] snap-start w-[60px] md:text-base md:h-auto md:leading-[28.8px] md:w-[calc(16.5%_-_8px)] before:accent-auto before:box-border before:caret-transparent before:text-neutral-900/80 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:tracking-[0.6px] before:leading-[27px] before:list-outside before:list-none before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:pb-[100%] before:border-separate before:font-poppins before:md:text-base before:md:leading-[28.8px]">
          <button
            aria-label="Load image 13 in gallery view"
            className="absolute text-neutral-900 text-[13.3333px] bg-transparent caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-[60px] border border-neutral-900/10 overflow-hidden p-0 rounded-[4%] border-solid left-0 top-0 font-arial md:w-full"
          >
            <img
              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/72.jpg"
              alt="Hugterra™ Massager"
              sizes="(min-width: 1400px) calc((845 - 4rem) / 4),
          (min-width: 990px) calc((65.0vw - 4rem) / 4),
          (min-width: 750px) calc((100vw - 15rem) / 8),
          calc((100vw - 8rem) / 3)"
              className="aspect-[auto_416_/_416] box-border caret-transparent h-full object-cover pointer-events-none w-full"
            />
          </button>
        </li>
        <li className="relative text-[15px] box-border caret-transparent shrink-0 h-full leading-[27px] snap-start w-[60px] md:text-base md:h-auto md:leading-[28.8px] md:w-[calc(16.5%_-_8px)] before:accent-auto before:box-border before:caret-transparent before:text-neutral-900/80 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:tracking-[0.6px] before:leading-[27px] before:list-outside before:list-none before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:pb-[100%] before:border-separate before:font-poppins before:md:text-base before:md:leading-[28.8px]">
          <button
            aria-label="Load image 14 in gallery view"
            className="absolute text-neutral-900 text-[13.3333px] bg-transparent caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-[60px] border border-neutral-900/10 overflow-hidden p-0 rounded-[4%] border-solid left-0 top-0 font-arial md:w-full"
          >
            <img
              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/73.jpg"
              alt="Hugterra™ Massager"
              sizes="(min-width: 1400px) calc((845 - 4rem) / 4),
          (min-width: 990px) calc((65.0vw - 4rem) / 4),
          (min-width: 750px) calc((100vw - 15rem) / 8),
          calc((100vw - 8rem) / 3)"
              className="aspect-[auto_416_/_416] box-border caret-transparent h-full object-cover pointer-events-none w-full"
            />
          </button>
        </li>
        <li className="relative text-[15px] box-border caret-transparent shrink-0 h-full leading-[27px] snap-start w-[60px] md:text-base md:h-auto md:leading-[28.8px] md:w-[calc(16.5%_-_8px)] before:accent-auto before:box-border before:caret-transparent before:text-neutral-900/80 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:tracking-[0.6px] before:leading-[27px] before:list-outside before:list-none before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:pb-[100%] before:border-separate before:font-poppins before:md:text-base before:md:leading-[28.8px]">
          <button
            aria-label="Load image 15 in gallery view"
            className="absolute text-neutral-900 text-[13.3333px] bg-transparent shadow-[rgb(18,18,18)_0px_0px_0px_1px] caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-[60px] border border-neutral-900 overflow-hidden p-0 rounded-[4%] border-solid left-0 top-0 font-arial md:shadow-none md:w-full md:border-neutral-900/10"
          >
            <img
              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/55.jpg"
              alt="Hugterra™ Massager"
              sizes="(min-width: 1400px) calc((845 - 4rem) / 4),
          (min-width: 990px) calc((65.0vw - 4rem) / 4),
          (min-width: 750px) calc((100vw - 15rem) / 8),
          calc((100vw - 8rem) / 3)"
              className="aspect-[auto_416_/_416] box-border caret-transparent h-full object-cover pointer-events-none w-full"
            />
          </button>
        </li>
        <li className="relative text-[15px] box-border caret-transparent shrink-0 h-full leading-[27px] snap-start w-[60px] md:text-base md:h-auto md:leading-[28.8px] md:w-[calc(16.5%_-_8px)] before:accent-auto before:box-border before:caret-transparent before:text-neutral-900/80 before:block before:text-[15px] before:not-italic before:normal-nums before:font-normal before:tracking-[0.6px] before:leading-[27px] before:list-outside before:list-none before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:pb-[100%] before:border-separate before:font-poppins before:md:text-base before:md:leading-[28.8px]">
          <button
            aria-label="Load image 16 in gallery view"
            className="absolute text-neutral-900 text-[13.3333px] bg-transparent caret-transparent block h-full tracking-[normal] leading-[normal] text-center w-[60px] border border-neutral-900/10 overflow-hidden p-0 rounded-[4%] border-solid left-0 top-0 font-arial md:w-full"
          >
            <img
              src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/60.jpg"
              alt="Hugterra™ Massager"
              sizes="(min-width: 1400px) calc((845 - 4rem) / 4),
          (min-width: 990px) calc((65.0vw - 4rem) / 4),
          (min-width: 750px) calc((100vw - 15rem) / 8),
          calc((100vw - 8rem) / 3)"
              className="aspect-[auto_416_/_416] box-border caret-transparent h-full object-cover pointer-events-none w-full"
            />
          </button>
        </li>
      </ul>
      <button
        type="button"
        name="next"
        aria-label="Slide right"
        className="text-[13.3333px] items-center bg-white shadow-[rgba(0,0,0,0.08)_0px_1px_1px_0px,rgba(0,0,0,0.06)_0px_1px_5px_0px] caret-transparent hidden h-10 justify-center tracking-[normal] leading-[normal] min-h-0 min-w-0 text-center w-[25px] rounded-[50%] font-arial md:shadow-none md:flex md:min-h-[auto] md:min-w-[auto]"
      >
        <img
          src="https://c.animaapp.com/mlgoj96l5DcjEk/assets/icon-27.svg"
          alt="Icon"
          className="box-border caret-transparent inline h-3 transform-none md:block md:h-2 md:-rotate-90"
        />
      </button>
    </div>
  );
};
