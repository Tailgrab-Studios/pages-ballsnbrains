import React from "react";
import ProductCard from "./ProductCard";
import { productsData } from "./ProductData";

const ProductCart = () => {
  return (
    <section
      id="comprar"
      className="p-4 md:p-8 bg-[#585858]/5 py-12 lg:py-18"
      aria-labelledby="product-title"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2
            id="product-title"
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-2"
          >
            🔥 RESCUE YOUR TESTOSTERONE NOW 🔥
          </h2>
          {/* <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select the package that best fits your needs and start experiencing
            the benefits today.
          </p> */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {productsData.map((product, index) => (
            <ProductCard
              key={index}
              tagText={product.tagText}
              title={product.title}
              supply={product.supply}
              pricePerBottle={product.pricePerBottle}
              subscriptionPricePerBottle={product.subscriptionPricePerBottle}
              subscriptionDiscount={product.subscriptionDiscount}
              oldTotal={product.oldTotal}
              newTotal={product.newTotal}
              subscriptionTotal={product.subscriptionTotal}
              shippingInfo={product.shippingInfo}
              shippingInfoSubscribe={product.shippingInfoSubscribe}
              imageUrl={product.imageUrl}
              checkoutUrl={product.checkoutUrl}
              subscriptionCheckoutUrl={product.subscriptionCheckoutUrl}
              isFeatured={product.isFeatured}
              buttonText={product.buttonText}
              priceTopSymbol={product.priceTopSymbol}
              valueProps={product.valueProps || []}
              subscriptionValueProps={product.subscriptionValueProps || []}
              bundlesAvailable={12}
            />
          ))}
        </div>
      </div>

      {/* <p className="text-center text-sm text-gray-700 pt-10 font-bold">
        FREE SHIPPING | 3-5 BUSINESS DAYS | 60-DAY MONEY BACK GUARANTEE
      </p> */}
    </section>
  );
};

export default ProductCart;
