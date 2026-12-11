import webBg from './assets/web-bg.jpg';
import carsLogo from './assets/cars-logo.png';

export default function Landing() {
    return (
        <div className="relative flex min-h-screen items-center justify-center bg-cover" style={{ backgroundImage: `url(${webBg})`}}>
            <div className='absolute inset-0 bg-white/74' />

            <div className='absolute inset-0 bg-[#C8101E] [clip-path:polygon(0_0,53%_0,0_72%)]' />
            <div className='absolute inset-0 bg-[#232B65] [clip-path:polygon(100%_28%,100%_100%,47%_100%)]' />

            <div className='relative z-10 flex flex-col items-center px-4 text-center'>
                <img src={carsLogo} alt="Cars logo" className='w-72 sm:w-96 md:w-[460px] h-auto object-contain drop-shadow-[0_10px_15px_rgba(0,0,0,0.45)]'/>

                <h1 className='font-dangrek -mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900'>
                    Catalog for Da Cars
                </h1>

                <button className='mt-6 rounded-2xl bg-neutral-800 px-8 py-3 text-xl font-black tracking-wider text-white shadow-lg transition hover:scale-105 hover:bg-neutral-900'>
                    LESS GOO
                </button>
            </div>
        </div>
    );
}