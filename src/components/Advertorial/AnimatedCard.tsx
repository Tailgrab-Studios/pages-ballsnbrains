import { BsCheckCircleFill, BsCart3 } from 'react-icons/bs';

const AnimatedCard = () => {
    return (
        <div id="pricing-section" className="border border-zinc-800 rounded-lg overflow-hidden">
            {/* Cabeçalho amarelo */}
            <div className="bg-yellow-400 py-4 px-4 text-center">
                <h3 className="text-2xl font-bold text-zinc-800">Special Offer</h3>
            </div>

            {/* AutoShip & Save */}
            <div className="py-4 text-center">
                <span className="inline-block px-3 py-1 text-base font-bold">
                    1 Month AutoShip & Save
                </span>
            </div>

            {/* Imagem do produto */}
            <div className="p-6 flex justify-center">
                <img
                    src="https://helloipanema.com/pot/imagesx/pote%20-%201%20frasco.webp"
                    // width={400}
                    // height={400}
                    alt="Hello Ipanema Product"
                    title='Hello Ipanema Product'
                    loading='lazy'
                    decoding='async'
                    className="w-full h-auto object-contain"
                    aria-label='Hello Ipanema Product'
                    aria-hidden='false'
                />
            </div>

            {/* Opções com preços */}
            <div className="px-4">
                {/* Linha 1 */}
                <div className="flex items-center justify-between border-t border-b border-zinc-800 py-3">
                    <div className="flex items-center">
                        <BsCheckCircleFill className="text-green-600 mr-2" size={20} />
                        <span className="font-medium">30-day supply delivered monthly</span>
                    </div>
                    <span className="font-bold text-xl">$54</span>
                </div>

                {/* Linha 2 */}
                <div className="flex items-center justify-between border-b border-zinc-800 py-3">
                    <div className="flex items-center">
                        <BsCheckCircleFill className="text-green-600 mr-2" size={20} />
                        <span className="font-medium">15% off for life</span>
                    </div>
                    <span className="font-bold text-xl">$10</span>
                </div>

                {/* Preços finais */}
                <div className="flex justify-end items-center py-3">
                    <span className="line-through text-red-500 text-xl mr-3">$76</span>
                    <span className="text-green-600 font-bold text-3xl">$54</span>
                </div>
            </div>

            {/* Botão de compra */}
            <div className="px-4 pb-4">
                <button aria-label="Add to cart" title="Add to cart" className="w-full bg-green-500 hover:bg-green-600 text-white font-bold text-xl py-4 flex items-center justify-center cursor-pointer">
                    <BsCart3 className="mr-2" size={22} /> ADD TO CART ▶
                </button>
            </div>

            {/* Informações de garantia */}
            <div className="px-4 py-3">
                <div className="flex justify-around mb-3">
                    <div className="flex items-center">
                        <BsCheckCircleFill className="text-green-600 mr-1" size={16} />
                        <span className="text-sm">Delivery montly</span>
                    </div>
                    <div className="flex items-center">
                        <BsCheckCircleFill className="text-green-600 mr-1" size={16} />
                        <span className="text-sm">60 Day Guarantee</span>
                    </div>
                </div>

                <div className="flex items-center justify-center mb-3">
                    <BsCheckCircleFill className="text-green-600 mr-1" size={16} />
                    <span className="text-sm">Online portal for easy cancel, skip, or pause.</span>
                </div>

                <div className="border-t border-b border-gray-200 py-3 my-2">
                    <p className="text-center font-medium">
                        Ships today, September 2 {" "}
                        <span className="text-sm text-gray-600">
                            if ordered within {" "}
                            <span className="text-green-600 font-bold">11hr 5mins 13 sec</span>
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AnimatedCard;