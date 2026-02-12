import { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { getProductLinkFromMeta } from '../utils/metaUtils';

export interface ProductOption {
  id: string;
  name: string;
  title: string;
  price: number;
  originalPrice: number;
  mainImage: string;
  kitImages: string[];
  purchaseLink: string;
}

interface ProductContextType {
  selectedProduct: ProductOption;
  setSelectedProduct: (product: ProductOption) => void;
  products: ProductOption[];
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider = ({ children, products: initialProducts }: { children: React.ReactNode, products: ProductOption[] }) => {
  const [products, setProducts] = useState<ProductOption[]>(initialProducts);
  const [selectedProduct, setSelectedProduct] = useState<ProductOption>(initialProducts[0]);

  // Hydrate products with links from meta tags on mount
  useEffect(() => {
    const hydratedProducts = initialProducts.map((product, index) => {
      const metaLink = getProductLinkFromMeta(index + 1);
      if (metaLink) {
        return { ...product, purchaseLink: metaLink };
      }
      return product;
    });

    setProducts(hydratedProducts);
    
    // Also update selected product if it was the first one and got updated
    const currentSelectedId = selectedProduct.id;
    const updatedSelected = hydratedProducts.find(p => p.id === currentSelectedId);
    if (updatedSelected) {
      setSelectedProduct(updatedSelected);
    }
  }, []); // Run once on mount

  const value = useMemo(() => ({
    selectedProduct,
    setSelectedProduct,
    products
  }), [selectedProduct, products]);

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
