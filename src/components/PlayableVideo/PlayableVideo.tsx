import React, { useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';

interface PlayableVideoProps {
  src: string;
  className?: string;
  poster?: string;
}

export const PlayableVideo: React.FC<PlayableVideoProps> = ({ src, className, poster }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      // State updates are handled by onPlay/onPause events
    }
  };

  return (
    <div 
      className={`relative cursor-pointer group overflow-hidden ${className || ''}`} 
      onClick={handleVideoClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <video
        ref={videoRef}
        src={src}
        className="w-full h-auto block"
        playsInline
        poster={poster}
        onEnded={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      
      {/* Overlay for Play/Pause Button */}
      <div 
        className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
          isPlaying && !isHovered ? 'opacity-0 pointer-events-none' : 'opacity-100'
        } ${!isPlaying ? 'bg-black/10' : ''}`}
      >
        <div className="bg-white/80 rounded-full p-3 sm:p-4 shadow-lg backdrop-blur-sm transform transition-all duration-200 hover:scale-110 hover:bg-white">
          {isPlaying ? (
            <Pause className="w-6 h-6 sm:w-8 sm:h-8 text-black fill-black" />
          ) : (
            <Play className="w-6 h-6 sm:w-8 sm:h-8 text-black fill-black ml-1" />
          )}
        </div>
      </div>
    </div>
  );
};
