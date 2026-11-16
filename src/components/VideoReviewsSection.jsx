import { useRef, useState } from 'react';
import FadeUp from './shared/FadeUp';
import playIcon from '@assets/icons/play-video.svg';
import starIcon from '@assets/icons/Star.svg';

import vid1 from '@assets/videos/depoiments/comp_UGC1.mp4';
import vid2 from '@assets/videos/depoiments/comp_UGC2.mp4';
import vid3 from '@assets/videos/depoiments/comp_UGC3.mp4';
import vid5 from '@assets/videos/depoiments/comp_UGC5.mp4';
import vid6 from '@assets/videos/depoiments/comp_UGC6.mp4';

const VIDEOS = [
  { src: vid1, name: 'James M.' },
  { src: vid2, name: 'Robert K.' },
  { src: vid3, name: 'David T.' },
  { src: vid5, name: 'Michael B.' },
  { src: vid6, name: 'Chris W.' },
];

function VideoCard({ src, name, delay }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const handleEnded = () => setPlaying(false);

  return (
    <FadeUp delay={delay} className="relative flex-shrink-0 w-[220px] md:w-auto rounded-2xl overflow-hidden border border-bb-separator bg-[#0e0e0e] cursor-pointer group" onClick={toggle}>
      <video
        ref={videoRef}
        src={src}
        className="w-full aspect-[9/16] object-cover"
        playsInline
        preload="metadata"
        onEnded={handleEnded}
      />

      {/* play overlay */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-200 ${playing ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <div className="w-14 h-14 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform duration-200">
          <img src={playIcon} alt="Play" className="w-6 h-6 ml-0.5" />
        </div>
      </div>

      {/* name + stars */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-3 pt-8">
        <div className="flex gap-0.5 mb-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <img key={i} src={starIcon} alt="" aria-hidden="true" className="w-3 h-3" />
          ))}
        </div>
        <p className="text-white text-xs font-semibold">{name}</p>
        <p className="text-white/50 text-[0.625rem]">Verified Buyer</p>
      </div>
    </FadeUp>
  );
}

export default function VideoReviewsSection() {
  return (
    <section className="px-4 py-16 md:py-24 overflow-hidden">
      <div className="max-w-[71.25rem] mx-auto">
        <FadeUp className="text-center mb-10 md:mb-14">
          <h2 className="text-[1.875rem] md:text-[3rem] font-bold! leading-tight tracking-tight">
            <span className="text-white">Real Men, </span>
            <span className="text-gold-gradient">Real Results</span>
          </h2>
          <p className="text-white/55 text-[0.9375rem] md:text-[1.0625rem] leading-relaxed max-w-[36rem] mx-auto mt-4">
            See what customers are saying after using Balls &amp; Brains Testosterone Coffee.
          </p>
        </FadeUp>

        {/* scrollable on mobile, grid on desktop */}
        <div className="flex md:grid md:grid-cols-5 gap-4 overflow-x-auto pb-4 md:overflow-visible md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 snap-x snap-mandatory">
          {VIDEOS.map((v, i) => (
            <VideoCard key={v.src} src={v.src} name={v.name} delay={i * 0.07} />
          ))}
        </div>
      </div>
    </section>
  );
}
