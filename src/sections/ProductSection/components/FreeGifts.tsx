import manhoodImg from '@/assets/images/icons/free/manhood.webp';
import boostImg from '@/assets/images/icons/free/boost.webp';
import bedImg from '@/assets/images/icons/free/bed.webp';
import energyImg from '@/assets/images/icons/free/energy.webp';

const gifts = [
  { title: "Manhood", image: manhoodImg },
  { title: "Testosterone Boost", image: boostImg },
  { title: "Longer Time in Bed", image: bedImg },
  { title: "Energy", image: energyImg },
];

export const FreeGifts = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
      {gifts.map((gift, index) => (
        <div key={index} className="flex flex-col items-center bg-white rounded-lg shadow-sm p-2 pt-4">
          <div className="w-full aspect-square rounded-lg flex items-center justify-center mb-3 shadow-inner h-[42px] max-h-fit">
            <img 
              src={gift.image} 
              alt={gift.title}
              className="w-[64px] h-[64px] object-contain"
            />
          </div>
          <div className="text-zinc-900 text-sm font-bold font-montserrat text-center leading-tight">
            {gift.title}
          </div>
        </div>
      ))}
    </div>
  );
};
