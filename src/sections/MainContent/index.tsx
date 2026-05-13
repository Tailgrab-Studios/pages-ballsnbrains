import { ArticleSection } from '@/sections/ArticleSection';
import { ProductShowcase } from '@/sections/ProductShowcase';
import { CommentsSection } from '@/sections/CommentsSection';
import { StickyButton } from '@/components/StickyButton';
import { MobileReviewsSidebar } from '@/sections/ArticleSection/components/MobileReviewsSidebar';

export const MainContent = () => {
  return (
    <main
      role="main"
      className="text-[15px] box-border caret-transparent leading-[27px] mb-[50px] font-montserrat md:text-base md:leading-[28.8px] md:mb-20"
    >
      <ArticleSection />
      <MobileReviewsSidebar />
      <ProductShowcase />
      <CommentsSection />
      <StickyButton />
    </main>
  );
};
