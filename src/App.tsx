import { AnnouncementBar } from "@/sections/AnnouncementBar";
import { Header } from "@/sections/Header";
import { Main } from "@/sections/Main";
import { Footer } from "@/sections/Footer";

function App() {
  /* const { isModalOpen, closeModal } = useExitIntent({
    enabled: true,
    delay: 500,
  }); */

  /* const { scrollToBuy } = useScrollToBuy(); */

  /* const handleClaimGifts = () => {
    scrollToBuy();
    closeModal();
  }; */

  return (
    <>
      <body className="text-neutral-900/80 text-[15px] not-italic normal-nums font-normal accent-auto bg-fixed bg-white box-border caret-transparent grid grid-cols-[100%] grid-rows-[auto_auto_1fr_auto] tracking-[0.6px] leading-[27px] list-outside list-disc min-h-full pointer-events-auto text-start indent-[0px] normal-case visible overflow-hidden border-separate font-poppins md:text-base md:leading-[28.8px] md:overflow-visible">
        <AnnouncementBar />
        <Header />
        <Main />
        <Footer />
        <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]"></div>
      </body>
    </>
  );
}

export default App;
