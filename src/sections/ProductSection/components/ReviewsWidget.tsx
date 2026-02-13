import { useState } from 'react';
import { X } from 'lucide-react';

// Import videos
import dep1 from '@/assets/videos/depoiments/dep1.mp4';
import dep2 from '@/assets/videos/depoiments/dep2.mp4';
import dep3 from '@/assets/videos/depoiments/dep3.mp4';
import dep4 from '@/assets/videos/depoiments/dep4.mp4';
import dep5 from '@/assets/videos/depoiments/dep5.mp4';
import dep6 from '@/assets/videos/depoiments/dep6.mp4';
import dep7 from '@/assets/videos/depoiments/dep7.mp4';
import dep8 from '@/assets/videos/depoiments/dep8.mp4';

const videos = [
  { id: 1, src: dep1, label: 'Review 1' },
  { id: 2, src: dep2, label: 'Review 2' },
  { id: 3, src: dep3, label: 'Review 3' },
  { id: 4, src: dep4, label: 'Review 4' },
  { id: 5, src: dep5, label: 'Review 5' },
  { id: 6, src: dep6, label: 'Review 6' },
  { id: 7, src: dep7, label: 'Review 7' },
  { id: 8, src: dep8, label: 'Review 8' },
];

export const ReviewsWidget = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <div className="w-full py-4 font-sans">
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}</style>
      <div className="flex flex-col gap-3">
        <h3 className="text-black text-base font-bold pl-4 md:pl-0">Some of Our Reviews</h3>
        
        {/* Horizontal Scroll List */}
        <div className="flex gap-4 overflow-x-auto px-4 pb-2 md:px-0 scrollbar-hide">
          {videos.map((video) => (
            <div
              key={video.id}
              className="flex-shrink-0 cursor-pointer flex flex-col items-center gap-2 group"
              onClick={() => setActiveVideo(video.src)}
              role="button"
              aria-label={`View ${video.label}`}
            >
              {/* Instagram Story-like Circle */}
              <div className={`relative w-[80px] h-[80px] rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 to-fuchsia-600 ${activeVideo === video.src ? 'grayscale' : ''} transition-all duration-300 transform group-hover:scale-105`}>
                <div className="w-full h-full rounded-full p-[2px] bg-white">
                  <video
                    src={video.src}
                    className="w-full h-full object-cover rounded-full pointer-events-none"
                    muted
                    loop
                    autoPlay
                    playsInline
                    preload="auto"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popup Video Player - Fixed Bottom Right */}
      {activeVideo && (
        <div className="fixed bottom-4 right-4 z-[9999] w-[280px] sm:w-[300px] shadow-2xl rounded-xl overflow-hidden animate-in fade-in slide-in-from-bottom-10 border border-gray-200 bg-black">
          <div className="relative aspect-[9/16]">
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-3 right-3 z-10 p-1.5 bg-black/60 rounded-full text-white hover:bg-black/80 transition-colors backdrop-blur-sm"
              aria-label="Close video"
            >
              <X size={18} />
            </button>
            <video
              src={activeVideo}
              autoPlay
              controls
              className="w-full h-full object-cover"
              playsInline
              // Loop can be nice for short testimonials
              loop 
            />
          </div>
        </div>
      )}
    </div>
  );
};
