import { ProductGallery } from "@/sections/ProductSection/components/ProductGallery";
import { ProductInfo } from "@/sections/ProductSection/components/ProductInfo";
import { ProductProvider } from "@/sections/ProductSection/context/ProductContext";
import { bundles } from "@/sections/ProductSection/data/products";
import balls_icon_47_svg from "@/assets/images/balls-assets/icon-47.svg";
import balls_126_png from "@/assets/images/balls-assets/126.png";
import balls_121_png from "@/assets/images/balls-assets/121.png";
import balls_91_png from "@/assets/images/balls-assets/91.png";

export const ProductSection = () => {
  return (
    <ProductProvider bundles={bundles}>
      <section className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
        <section className="text-[15px] bg-fixed bg-white box-border caret-transparent leading-[27px] pt-2.5 pb-[30px] md:text-base md:leading-[28.8px] md:pt-7 md:pb-[60px]">
          <div className="text-[15px] box-border caret-transparent leading-[27px] max-w-full w-[1423px] mx-auto px-4 md:text-base md:leading-[28.8px] md:px-[60px]">
            <div className="text-[15px] box-border caret-transparent gap-x-0 flex flex-col flex-wrap grid-cols-none justify-center leading-[27px] list-none gap-y-[5px] md:text-base md:gap-x-[30px] md:grid md:flex-row md:grid-cols-[calc(50%_-_15px)_calc(50%_-_15px)] md:justify-normal md:leading-[28.8px] md:gap-y-[30px]">
              <ProductGallery />
              <ProductInfo />
            </div>
          </div>
        <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
          <div className="fixed text-[15px] items-center bg-black/80 box-border caret-transparent hidden h-full justify-center leading-[27px] w-full z-[1000] left-0 top-0 md:text-base md:leading-[28.8px]">
            <div className="relative text-[15px] bg-white shadow-[rgba(0,0,0,0.2)_0px_4px_15px_0px] box-border caret-transparent leading-[27px] max-w-[500px] w-full z-[99999] border-sky-700 m-2.5 pt-5 pb-[30px] px-[30px] rounded-[31px] border-[3px] border-solid md:text-base md:leading-[28.8px]">
              <div className="absolute text-[15px] bg-sky-700 box-border caret-transparent h-[45px] leading-[27px] w-[45px] p-[13px] rounded-[50%] -right-4 -top-4 md:text-base md:leading-[28.8px]">
                <img
                  src={balls_icon_47_svg}
                  alt="Icon"
                  className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]"
                />
              </div>
              <div className="text-[15px] items-center box-border caret-transparent gap-x-5 flex leading-[27px] gap-y-5 align-middle md:text-base md:leading-[28.8px]">
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                  <img
                    src={balls_126_png}
                    className="text-[15px] box-border caret-transparent h-full leading-[27px] max-h-[150px] max-w-[150px] w-full md:text-base md:leading-[28.8px]"
                  />
                </div>
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                  <p className="text-black text-xl font-bold box-border caret-transparent leading-[27.64px] mb-[5px] font-montserrat">
                    10 Headache Patches
                  </p>
                  <h3 className="text-[#C49A43] text-xl font-bold box-border caret-transparent leading-[27.64px] mt-5 mb-[5px] font-montserrat">
                    <del className="box-border caret-transparent line-through">
                      <span className="box-border caret-transparent">$25</span>
                    </del>
                    FREE
                  </h3>
                </div>
              </div>
              <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                  <p className="text-black text-[17px] box-border caret-transparent leading-[27.64px] mt-4 font-montserrat">
                    <strong className="text-xl font-bold box-border caret-transparent mt-4 mb-[5px]">
                      Herbal Patches for Headache Relief—FREE with Your Order
                      Today!
                    </strong>
                  </p>
                  <p className="text-black text-[17px] box-border caret-transparent leading-[27.64px] mt-4 font-montserrat">
                    Made from{" "}
                    <strong className="text-xl font-bold box-border caret-transparent mt-4 mb-[5px]">
                      100% natural ingredients
                    </strong>
                    , these patches help soothe{" "}
                    <strong className="text-xl font-bold box-border caret-transparent mt-4 mb-[5px]">
                      tension headaches and migraines{" "}
                    </strong>
                    by dilating blood vessels &amp; regulating blood pressure.
                    Simply apply and feel the calming effects kick in!
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="fixed text-[15px] items-center bg-black/80 box-border caret-transparent hidden h-full justify-center leading-[27px] w-full z-[1000] left-0 top-0 md:text-base md:leading-[28.8px]">
            <div className="relative text-[15px] bg-white shadow-[rgba(0,0,0,0.2)_0px_4px_15px_0px] box-border caret-transparent leading-[27px] max-w-[500px] w-full z-[99999] border-sky-700 m-2.5 pt-5 pb-[30px] px-[30px] rounded-[31px] border-[3px] border-solid md:text-base md:leading-[28.8px]">
              <div className="absolute text-[15px] bg-sky-700 box-border caret-transparent h-[45px] leading-[27px] w-[45px] p-[13px] rounded-[50%] -right-4 -top-4 md:text-base md:leading-[28.8px]">
                <img
                  src={balls_icon_47_svg}
                  alt="Icon"
                  className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]"
                />
              </div>
              <div className="text-[15px] items-center box-border caret-transparent gap-x-5 flex leading-[27px] gap-y-5 align-middle md:text-base md:leading-[28.8px]">
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                  <img
                    src={balls_121_png}
                    className="text-[15px] box-border caret-transparent h-full leading-[27px] max-h-[150px] max-w-[150px] w-full md:text-base md:leading-[28.8px]"
                  />
                </div>
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                  <p className="text-black text-xl font-bold box-border caret-transparent leading-[27.64px] mb-[5px] font-montserrat">
                    12 Neck Pain Patches
                  </p>
                  <h3 className="text-[#C49A43] text-xl font-bold box-border caret-transparent leading-[27.64px] mt-5 mb-[5px] font-montserrat">
                    <del className="box-border caret-transparent line-through">
                      <span className="box-border caret-transparent">$20</span>
                    </del>
                    FREE
                  </h3>
                </div>
              </div>
              <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                  <p className="text-black text-[17px] box-border caret-transparent leading-[27.64px] mt-4 font-montserrat">
                    <strong className="text-xl font-bold box-border caret-transparent mt-4 mb-[5px]">
                      Herbal Neck Pain Relief Patches—FREE with Your Order
                      Today!
                    </strong>
                  </p>
                  <p className="text-black text-[17px] box-border caret-transparent leading-[27.64px] mt-4 font-montserrat">
                    <strong className="text-xl font-bold box-border caret-transparent mt-4 mb-[5px]">
                      Soothe neck pain naturally with our herbal relief
                      patches!{" "}
                    </strong>
                    Made from{" "}
                    <strong className="text-xl font-bold box-border caret-transparent mt-4 mb-[5px]">
                      100% natural ingredients
                    </strong>
                    , they promote muscle relaxation, easing tension and
                    soreness—just apply and feel the relief.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="fixed text-[15px] items-center bg-black/80 box-border caret-transparent hidden h-full justify-center leading-[27px] w-full z-[1000] left-0 top-0 md:text-base md:leading-[28.8px]">
            <div className="relative text-[15px] bg-white shadow-[rgba(0,0,0,0.2)_0px_4px_15px_0px] box-border caret-transparent leading-[27px] max-w-[500px] w-full z-[99999] border-sky-700 m-2.5 pt-5 pb-[30px] px-[30px] rounded-[31px] border-[3px] border-solid md:text-base md:leading-[28.8px]">
              <div className="absolute text-[15px] bg-sky-700 box-border caret-transparent h-[45px] leading-[27px] w-[45px] p-[13px] rounded-[50%] -right-4 -top-4 md:text-base md:leading-[28.8px]">
                <img
                  src={balls_icon_47_svg}
                  alt="Icon"
                  className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]"
                />
              </div>
              <div className="text-[15px] items-center box-border caret-transparent gap-x-5 flex leading-[27px] gap-y-5 align-middle md:text-base md:leading-[28.8px]">
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                  <img
                    src={balls_91_png}
                    className="text-[15px] box-border caret-transparent h-full leading-[27px] max-h-[150px] max-w-[150px] w-full md:text-base md:leading-[28.8px]"
                  />
                </div>
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                  <p className="text-black text-xl font-bold box-border caret-transparent leading-[27.64px] mb-[5px] font-montserrat">
                    Neck Pain E-Book
                  </p>
                  <h3 className="text-[#C49A43] text-xl font-bold box-border caret-transparent leading-[27.64px] mt-5 mb-[5px] font-montserrat">
                    <del className="box-border caret-transparent line-through">
                      <span className="box-border caret-transparent">$19</span>
                    </del>
                    FREE
                  </h3>
                </div>
              </div>
              <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                <div className="text-[15px] box-border caret-transparent leading-[27px] md:text-base md:leading-[28.8px]">
                  <p className="text-black text-[17px] box-border caret-transparent leading-[27.64px] mt-4 font-montserrat">
                    <strong className="text-xl font-bold box-border caret-transparent mt-4 mb-[5px]">
                      Ultimate Guide to Beat Neck Pain and Headaches—FREE with
                      Your Order Today!
                    </strong>
                  </p>
                  <p className="text-black text-[17px] box-border caret-transparent leading-[27.64px] mt-4 font-montserrat">
                    This expert-backed eBook covers{" "}
                    <strong className="text-xl font-bold box-border caret-transparent mt-4 mb-[5px]">
                      proven techniques, exercises, and lifestyle tips{" "}
                    </strong>
                    to help you eliminate pain and regain comfort—naturally.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
    </ProductProvider>
  );
};
