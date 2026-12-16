import webBg from './assets/web-bg.jpg';
import carsLogo from './assets/cars-logo.png';
import LMcQ from './assets/lightning-mcq.png';
import DocH from './assets/doc-hudson.png';

export default function Landing({ onStart }) {
    return (
        <div className="relative flex min-h-screen items-center justify-center bg-cover" style={{ backgroundImage: `url(${webBg})`}}>
            <div className='absolute inset-0 bg-white/74' />

            <div className='absolute inset-0 bg-[#C8101E] [clip-path:polygon(0_0,53%_0,0_72%)] animate-red-sweep'>
                <img src={LMcQ} alt='Lightning McQueen' className='w-96 sm:w-128 md:w-[460px] h-auto object-contain animate-drive-left'/>
            </div>
            <div className='absolute inset-0 bg-[#232B65] [clip-path:polygon(100%_28%,100%_100%,47%_100%)] animate-blue-sweep' />
            <img src={DocH} alt="Da OG GOAT" className='absolute bottom-0 right-0 w-96 sm:w-128 md:w-[460px] h-auto object-contain animate-drive-right'/>

            <div className='relative z-10 flex flex-col items-center px-4 text-center h-screen'>
                <img src={carsLogo} alt="Cars logo" className='w-96 sm:w-128 md:w-[660px] h-auto object-contain drop-shadow-[0_10px_15px_rgba(0,0,0,0.45)] mt-20 animate-logo-pop'/>

                <h1 className='font-dangrek mt-10 text-4xl sm:text-6xl tracking-tight text-neutral-900 animate-title-up'>
                    Catalog for Da Cars
                </h1>

                <button className='font-bungee mt-12 rounded-2xl bg-neutral-800 px-3 py-2 text-3xl font-black tracking-wider text-white shadow-lg transition hover:scale-105 hover:bg-neutral-900 animate-cta'
                    onClick={onStart}
                >
                    LESS GOO
                </button>
            </div>
        </div>
    );
}
