import type { FC } from 'react';
import { BsClock } from 'react-icons/bs';
import bannerMobile from '../../../assets/images/banner-header-mobile.webp';
import bannerDesktop from '../../../assets/images/banner-header-desk.webp';

const Banner: FC = () => {
    return (
        <>
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 p-2">
                <span className="text-gray-700">Women</span>
                <span className="text-gray-500 mx-1">›</span>
                <span className="text-primary font-medium">Hormonal Health</span>
            </div>

            {/* Banner com conteúdo sobreposto */}
            <div className="relative text-white overflow-hidden rounded-lg">
                {/* Imagens de fundo responsivas */}
                <div className="w-full h-auto rounded-lg">
                    <img
                        src={bannerMobile}
                        alt="Banner"
                        title="Banner"
                        aria-label="Banner"
                        className="w-full object-cover md:hidden"
                        style={{ maxHeight: '280px' }}
                    />
                    <img
                        src={bannerDesktop}
                        alt="Banner"
                        title="Banner"
                        aria-label="Banner"
                        className="hidden md:block w-full object-cover"
                        style={{ maxHeight: '420px' }}
                    />
                </div>


                {/* Conteúdo sobreposto */}
                <div className="absolute inset-0 flex flex-col justify-end">
                    <div className="container mx-auto max-w-screen-xl pb-6 px-4 md:px-6 lg:px-8">
                        {/* Tags e tempo de leitura */}
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span className="py-1 px-3 text-xs md:text-sm rounded-md border border-white/50">
                                Wellness
                            </span>
                            <span className="py-1 px-3 text-xs md:text-sm rounded-md border border-white/50">
                                Health
                            </span>
                            <span className="flex items-center gap-1.5 text-sm">
                                <BsClock size={14} />
                                <span>5 min read</span>
                            </span>
                        </div>

                        {/* Título */}
                        <h1 className="text-4xl font-bold">
                            "The Brazilian Morning Superfoods That
                            <br className="block" />
                            <span className="text-primary"> Makes Weight Loss Feel Easier"</span>
                        </h1>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Banner;