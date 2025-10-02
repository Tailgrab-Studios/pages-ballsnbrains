import { BsCalendar3, BsX, BsCheckLg } from "react-icons/bs";
import authorImage from "../../assets/images/advertorial-author.webp";
import advertorialImage1 from "../../assets/images/advertorial-1.webp";
import advertorialImage2 from "../../assets/images/advertorial-2.webp";
import advertorialImage3 from "../../assets/images/advertorial-3.webp";
import advertorialImage4 from "../../assets/images/advertorial-4.webp";
import advertorialImage5 from "../../assets/images/advertorial-5.webp";
import advertorialImage6 from "../../assets/images/advertorial-6.webp";
import advertorialImage7 from "../../assets/images/advertorial-7.webp";
import advertorialWarranty from "../../assets/images/advertorial-warranty.webp";
import AnimatedCard from "./AnimatedCard";
import LazyImage from "../LazyImage/LazyImage";
import LazyBackground from "../LazyBackground/LazyBackground";
import Comments05 from "../../assets/images/coments-05.webp";
import CommentsMobile from "../../assets/images/coments-adv-mobile.webp";

const Advertorial = () => {
  return (
    <>
      {/* Conteúdo em duas colunas */}
      <div className="flex w-full flex-col md:flex-row items-start gap-8 text-xl lg:gap-[62px] pt-4 md:pt-8 px-4">
        {/* Coluna de conteúdo principal */}
        <div className="w-full">
          {/* Autor e data */}
          <div className="pb-4 md:pb-8">
            <div className="flex items-center bg-zinc-800 rounded-lg p-3 w-fit text-sm md:text-base text-white">
              <LazyImage
                src={authorImage}
                alt="Author Image"
                className="rounded-full mr-3 object-cover"
                width={40}
                height={40}
                eager={false}
              />
              <div className="flex items-center gap-2">
                <span className="font-medium text-[12px] sm:text-base">
                  Posted by Jenifer Smith
                </span>
                <span className="mx-2">|</span>
                <div className="flex items-center gap-1 text-[12px] sm:text-base">
                  <BsCalendar3 size={18} />
                  <span>September 2, 2025</span>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
              Let’s be REAL about those cravings that hit out of nowhere
            </h2>

            <p className="mb-4">
              <strong>You know the feeling:</strong> that 3 p.m. slump that
              sends you reaching for snacks… or the 10 p.m. raid when you’re
              suddenly standing there with a spoon in the peanut-butter jar,
              wondering how you got there—again.
            </p>

            <LazyImage
              src={advertorialImage1}
              alt="Advertorial Image"
              className="w-full rounded-lg my-5"
              width={1200}
              height={619}
            />

            <p className="mb-4">
              If this is your reality, please know{" "}
              <strong>you're not alone.</strong>.
            </p>

            <p className="mb-4">
              Our American modern diet has thrown our natural hunger signals so
              out of whack that we're left in a constant battle with our own
              bodies.
            </p>

            <p className="mb-4">
              That overwhelming urge for junk food isn't a weakness. It's your
              body's desperate <strong>SOS signal</strong> for the real,
              essential nutrients it's starving for.
            </p>

            <LazyImage
              src={advertorialImage2}
              alt="Advertorial Image"
              className="w-full rounded-lg my-5"
              width={1201}
              height={458}
            />

            <p className="mb-4">
              <strong>But here's the cruel joke:</strong> the very foods we're
              driven to crave are designed to make the cravings ten times worse.
            </p>

            <p className="mb-4">
              It's like being desperately thirsty and drinking salt water.{" "}
              <strong>The more you drink, the thirstier you get.</strong>
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
              Your Body Wasn’t Designed for the Modern American Diet
            </h2>
            <LazyImage
              src={advertorialImage3}
              alt="Advertorial Image"
              className="w-full rounded-lg my-5"
              width={1200}
              height={655}
            />

            <div className="flex flex-col md:flex-row gap-4 mt-6 mb-8">
              {/* Card 1 - Laranja com X */}
              <div className="flex-1 bg-primary rounded-lg p-5 text-white relative">
                <BsX size={34} className="text-white absolute top-1 right-1" />
                <p className="font-medium text-lg">
                  You weren't built for processed foods, hidden sugar, or
                  chemical additives
                </p>
              </div>

              {/* Card 2 - Laranja com X */}
              <div className="flex-1 bg-primary rounded-lg p-5 text-white relative">
                <BsX size={34} className="text-white absolute top-1 right-1" />
                <p className="font-medium text-lg">
                  You weren't built for synthetic stimulants or diet pills to
                  replace real nourishment
                </p>
              </div>

              {/* Card 3 - Verde com Check */}
              <div className="flex-1 bg-green-600 rounded-lg p-5 text-white relative">
                <BsCheckLg
                  size={34}
                  className="text-white absolute top-1 right-1"
                />
                <p className="font-medium text-lg">
                  You were built to be nourished: deeply, naturally, and
                  instinctively
                </p>
              </div>
            </div>

            <p className="mb-4">
              Take for example: Brazilian women are nourished differently. They
              know what modern American culture has forgotten: that{" "}
              <strong>
                natural superfoods are sacred sources of vitality.
              </strong>
            </p>

            <p className="mb-4">
              They don’t live on sugar spikes — they fuel steady energy. They
              don’t eat empty calories — they nourish their bodies from within.
            </p>

            <p className="mb-4">
              But American food companies got greedy.{" "}
              <strong>And we’ve paid the price</strong>
            </p>

            <div className="relative flex items-center justify-center">
              <p className="absolute text-white font-bold text-[18px] text-2xl md:text-3xl">
                No One Is Talking About This <br></br>
                <span className="text-[#EF9F29]">BUT EVERY WOMAN FEELS IT</span>
              </p>
              <LazyImage
                src={advertorialImage4}
                alt="Advertorial Image"
                className="w-full rounded-lg my-5"
                width={1200}
                height={639}
              />
            </div>

            <p className="mb-4 font-bold">
              The constant cravings. The energy crashes. The disappearing
              metabolism. The weight gain. The hunger that's not just "appetite"
              but full biological chaos.
            </p>

            <p className="mb-4">It’s not “just life.” It’s not your fault.</p>

            <p className="mb-4">
              It’s what happens when your gut is starved of real prebiotics,
              fibers and nutrients — the exact fuel your microbiome needs to run
              one of the most important hormonal processes in your body:{" "}
              <span className="font-bold text-[#EF9F29]">
                GLP-1 production.
              </span>
            </p>

            <p className="mb-4">
              When your gut bacteria don’t get that fuel, GLP-1 shuts down. And
              once it’s off, your appetite switch is broken — you never feel
              full, cravings take over, and stubborn fat piles on.
            </p>

            <p className="mb-4">
              We've tried living on ultra-processed American foods.{" "}
              <span className="font-bold text-[#EF9F29]">
                Now it's time to do what beautiful and sexy, average Brazilian
                women do everyday.
              </span>
            </p>

            <LazyImage
              src={advertorialImage5}
              alt="Advertorial Image"
              className="w-full rounded-lg my-5"
              width={1536}
              height={1024}
            />

            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
              The First Brazilian Blend That Boosts Your Natural GLP-1
              Production
            </h2>
            <p className="mb-4">
              <strong>Hello Ipanema's Bom Dia GLP-1</strong> isn’t a diet pill.
              It isn't a synthetic injection made in a lab. And it{" "}
              <strong>wasn’t created to fit into trends</strong> - it was
              created to restore what was lost when America abandoned real
              nutrition.
            </p>

            <LazyImage
              src={advertorialImage6}
              alt="Advertorial Image"
              className="w-full rounded-lg my-5"
              width={1080}
              height={1433}
            />

            <p className="mb-4">
              This is the <strong>first female-focused prebiotic blend</strong>{" "}
              made from the most powerful Brazilian superfoods. The same
              superfoods behind those toned, slim, Brazilian beach bodies
              admired around the world.
            </p>

            {/* Componente de superfoods com layout como no HTML fornecido usando rem/em */}
            <LazyBackground
              src={advertorialImage7}
              backgroundSize="cover"
              backgroundPosition="center"
              backgroundRepeat="no-repeat"
              className="flex flex-col justify-between sm:flex-row overflow-hidden bg-[#FFF0F5] rounded-[0.625rem] p-[0.625rem] mb-[0.9375rem] sm:mb-[1.25rem] relative"
            >
              <div className="absolute bottom-0 right-0 sm:hidden">
                {/* SVG omitido para simplificar */}
              </div>

              <div className="sm:pt-[17%] sm:pl-[1%] md:pt-[20%] md:pl-[3%]"></div>

              <div className="flex flex-col sm:max-w-[22.625rem]">
                {/* Card 1 - Green Banana */}
                <div className="p-[1.25rem] mb-[0.625rem] flex flex-col gap-[0.625rem] bg-white rounded-[0.3125rem]">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">🍌</span>
                    <span
                      style={{ color: "black" }}
                      className="ml-[0.3125rem] text-[1.125rem] leading-[120%] font-bold"
                    >
                      Green Banana
                    </span>
                  </div>
                  <div className="text-[1rem] leading-[150%] font-normal">
                    <p style={{ color: "black" }}>
                      A special source of resistant fiber that nourishes the
                      good bacteria in your gut and activates natural GLP-1,
                      helping control appetite and accelerate fat loss.
                    </p>
                  </div>
                </div>

                {/* Card 2 - Açaí */}
                <div className="p-[1.25rem] mb-[0.625rem] flex flex-col gap-[0.625rem] bg-white rounded-[0.3125rem]">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">🫐</span>
                    <span
                      style={{ color: "black" }}
                      className="ml-[0.3125rem] text-[1.125rem] leading-[120%] font-bold"
                    >
                      Açaí
                    </span>
                  </div>
                  <div className="text-[1rem] leading-[150%] font-normal">
                    <p style={{ color: "black" }}>
                      Antioxidant powerhouse that supports metabolism and helps
                      tame sudden, sugar-driven cravings and support steady
                      weight loss.
                    </p>
                  </div>
                </div>

                {/* Card 3 - Cupuaçu */}
                <div className="p-[1.25rem] mb-[0.625rem] flex flex-col gap-[0.625rem] bg-white rounded-[0.3125rem]">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">🥭</span>
                    <span
                      style={{ color: "black" }}
                      className="ml-[0.3125rem] text-[1.125rem] leading-[120%] font-bold"
                    >
                      Cupuaçu
                    </span>
                  </div>
                  <div className="text-[1rem] leading-[150%] font-normal">
                    <p style={{ color: "black" }}>
                      Amazonian superfruit that soothes digestion, reduces
                      bloating, and restores natural energy.
                    </p>
                  </div>
                </div>

                {/* Card 4 - Yerba Mate */}
                <div className="p-[1.25rem] flex flex-col gap-[0.625rem] bg-white rounded-[0.3125rem]">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">🍵</span>
                    <span
                      style={{ color: "black" }}
                      className="ml-[0.3125rem] text-[1.125rem] leading-[120%] font-bold"
                    >
                      Yerba Mate
                    </span>
                  </div>
                  <div className="text-[1rem] leading-[150%] font-normal">
                    <p style={{ color: "black" }}>
                      A clean energy booster that fires up metabolism and curbs
                      mindless snacking.
                    </p>
                  </div>
                </div>
              </div>
            </LazyBackground>
            <p className="mb-4">
              No fillers. No synthetic junk. Just pure, powerful nourishment
              from Brazil that <strong>your body has been craving.</strong>
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
              What Women Are Saying After Just a Few Weeks
            </h2>
            <LazyImage
              src={Comments05}
              alt="Advertorial Image"
              className="w-full rounded-lg my-5 hidden md:flex"
              width={1200}
              height={639}
            />
            <LazyImage
              src={CommentsMobile}
              alt="Advertorial Image"
              className="w-full rounded-lg my-5 md:hidden"
              width={1200}
              height={639}
            />
            <p className="mb-4 font-bold">
              This isn't a miracle. It's not hype. It’s your biology, finally
              working WITH you again!
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
              If You’ve Tried Everything and Still Feel Out of Control…
            </h2>
            <p className="mb-4">
              <strong>Bom dia GLP-1</strong> is different. It doesn't just put a
              band-aid on your uncontrollable hunger — it gets to the root of
              weight gain by helping your body produce its own GLP-1, naturally.
            </p>

            {/* Seção de garantia - versão mais fiel à imagem de referência */}
            <div className="border border-gray-200 rounded-lg overflow-hidden my-8 p-6 relative text-secondary">
              <div className="flex flex-col md:flex-row">
                {/* Coluna da imagem - lado esquerdo */}
                <div className="md:w-1/3 flex justify-center items-center mb-6 md:mb-0">
                  <LazyImage
                    src={advertorialWarranty}
                    alt="60 Days Free Trial"
                    className="w-96 h-84 object-contain"
                    width={1080}
                    height={1080}
                  />
                </div>

                {/* Coluna do texto - lado direito */}
                <div className="md:w-2/3 md:pl-6">
                  <h2 className="text-3xl font-bold mb-4 text-secondary">
                    You have 60 days to try it
                  </h2>
                  <p className="mb-4 text-xl">
                    If you don't feel the shift - that real, deep "omg this is
                    working" feeling - you get your money back. It's that simple
                  </p>
                  <p className="mb-4 text-xl font-medium">
                    But if your body responds like thousands of others have?
                  </p>
                  <p className="mb-6 text-xl">
                    You'll see what it feels like to finally, truly be in
                    control.
                  </p>
                </div>
              </div>
            </div>

            <p className="mb-6 text-lg text-green-600 italic flex items-center justify-center">
              <span className="text-2xl mr-2">👉</span>
              Tap below to turn on your natural "stop eating" signal
            </p>
            <div className="text-center">
              <a
                href="#buy"
                className="inline-block text-center bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg transition-colors duration-300 text-xl uppercase"
              >
                TRY BOM DIA GLP-1 TODAY
              </a>
              <p className="text-center mt-4 text-gray-700 text-sm">
                No hunger. No cravings. Just natural satisfaction.
              </p>
            </div>
          </div>
        </div>

        {/* Coluna do card de oferta */}
        <div className="hidden lg:block w-full max-w-[400px] lg:sticky lg:top-4 lg:h-fit lg:self-start">
          <AnimatedCard />
        </div>
      </div>
    </>
  );
};

export default Advertorial;
