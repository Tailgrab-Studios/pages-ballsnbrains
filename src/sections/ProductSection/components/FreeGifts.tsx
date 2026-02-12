import { Power, Zap, Timer, Pill } from 'lucide-react';

const gifts = [
  { title: "Manhood", icon: Power },
  { title: "Testosterone Boost", icon: Zap },
  { title: "Longer Time in Bed", icon: Timer },
  { title: "Energy", icon: Pill },
];

export const FreeGifts = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
      {gifts.map((gift, index) => (
        <div key={index} className="flex flex-col items-center bg-white rounded-lg shadow-sm p-2">
          <div className="bg-black w-full aspect-square rounded-lg flex items-center justify-center mb-3 shadow-inner">
            <gift.icon className="text-yellow-400 w-1/2 h-1/2 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" strokeWidth={2.5} />
          </div>
          <div className="text-zinc-900 text-sm font-bold font-montserrat text-center leading-tight">
            {gift.title}
          </div>
        </div>
      ))}
    </div>
  );
};
