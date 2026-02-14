import { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { getProductLinkFromMeta } from '../utils/metaUtils';

export type PurchaseType = 'subscription' | 'onetime';

export interface ProductOption {
  id: string;
  name: string;
  title: string;
  price: number;
  originalPrice?: number;
  mainImage: string;
  kitImages: string[];
  purchaseLink: string;
  quantity: number;
  type: PurchaseType;
}

export interface BundleConfig {
  id: string;
  name: string; // Base name e.g. "1 Pouch"
  quantity: number;
  images: {
    main: string;
    kit: string[];
  };
  subscription: {
    price: number;
    title: string;
    // originalPrice is derived from onetime.price
  };
  onetime: {
    price: number;
    originalPrice: number;
    title: string;
  };
}

interface ProductContextType {
  selectedProduct: ProductOption;
  setSelectedProduct: (product: ProductOption) => void;
  products: ProductOption[];
  purchaseType: PurchaseType;
  setPurchaseType: (type: PurchaseType) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider = ({ children, bundles }: { children: React.ReactNode, bundles: BundleConfig[] }) => {
  const [purchaseType, setPurchaseType] = useState<PurchaseType>('subscription');
  
  // Convert bundles to products based on purchase type
  const currentProducts = useMemo(() => {
    return bundles.map((bundle, index) => {
      const isSub = purchaseType === 'subscription';
      const config = isSub ? bundle.subscription : bundle.onetime;
      
      // For subscription, original price is the one-time price.
      // For one-time, we don't show an original price.
      const originalPrice = isSub ? bundle.onetime.price : undefined;
      
      return {
        id: `${bundle.id}-${purchaseType}`,
        name: bundle.name,
        title: config.title,
        price: config.price,
        originalPrice: originalPrice,
        mainImage: bundle.images.main,
        kitImages: bundle.images.kit,
        purchaseLink: '', // Will be hydrated
        quantity: bundle.quantity,
        type: purchaseType,
        _bundleIndex: index // Helper for meta hydration
      };
    });
  }, [bundles, purchaseType]);

  const [products, setProducts] = useState<ProductOption[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<ProductOption | null>(null);

  // Sync derived products to state and hydrate
  useEffect(() => {
    const hydratedProducts = currentProducts.map((product) => {
      const metaLink = getProductLinkFromMeta(product._bundleIndex + 1, purchaseType);
      if (metaLink) {
        return { ...product, purchaseLink: metaLink };
      }
      return product;
    });

    setProducts(hydratedProducts);
    
    // Maintain selection across type switches if possible
    // or select the equivalent product
    if (selectedProduct) {
       // Find the product with the same quantity
       const matching = hydratedProducts.find(p => p.quantity === selectedProduct.quantity);
       if (matching) setSelectedProduct(matching);
       else setSelectedProduct(hydratedProducts[hydratedProducts.length - 1]);
    } else {
      // Default to bundle-3 (index 2) or the last available product
      const defaultProduct = hydratedProducts.find(p => p.id.includes('bundle-3')) || hydratedProducts[hydratedProducts.length - 1];
      setSelectedProduct(defaultProduct);
    }
  }, [currentProducts, purchaseType]); // Re-run when products definition changes

  const value = useMemo(() => ({
    selectedProduct: selectedProduct || products[0] || {} as ProductOption,
    setSelectedProduct,
    products,
    purchaseType,
    setPurchaseType
  }), [selectedProduct, products, purchaseType]);

  if (!products.length) return null;

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProduct must be used within a ProductProvider');
  }
  return context;
};
