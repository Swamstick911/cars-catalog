import catalogTop from './assets/catalog-top.png';
import cars from './cars';

export default function Catalog() {
    return (
        <div className='min-h-screen bg-linear-to-br from-[#00000] to-[#FF0000] pb-16 transparent-57'>
            <img src={catalogTop} alt="banner" className='w-full aspect-[5/2] object-cover object-bottom border-b-4 border-black' />

            <div className='relative mx-auto mt-10 w-[92%] sm:w-[78%] min-h-screen bg-[#250707] border-2 border-[#FF000] px-6 sm:px-10 pt-20 pb-10'>
                <h1 className='absolute top-0  left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#DA2121] px-6 py-3 font-bungee text-white text-xl sm:text-3xl md:text-4xl whitespace-nowrap'>
                    THE CARS UNIVERSE
                </h1>

                <div className='flex flex-wrap items-center justify-between gap-4 font-dangrek text-white text-xl sm:text-2xl'>
                    <span>Filter:</span>
                    <select aria-label="Movie" className='bg-[#DA2121] rounded-md px-3 py-1 cursor-pointer'>
                        <option value="">Movie</option>
                        <option>Cars</option>
                        <option>Cars 2</option>
                        <option>Cars 3</option>
                    </select>

                    <select aria-label="Horsepower" className='bg-[#DA2121] rounded-md px-3 py-1 cursor-pointer'>
                        <option value="">H.P.</option>
                        <option>0-300</option>
                        <option>301-600</option>
                        <option>601-900</option>
                        <option>900+</option>
                    </select>

                    <select aria-label='Piston Cups' className='bg-[#DA2121] rounded-md px-3 py-1 cursor-pointer'>
                        <option value="">Piston Cups</option>
                        <option>0</option>
                        <option>1-3</option>
                        <option>4-6</option>
                        <option>7+</option>
                    </select>

                </div>

                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-12'>
                    {cars.map((car) => (
                        <figure key={car.id} className='flex flex-col aspect-square min-w-0 bg-white border-2 border-red-600 p-2 sm:p-4 transition-transform duration-300 hover:scale-105'>
                            <img src={car.image} alt={car.name} loading='lazy' className='w-full min-h-0 flex-1 object-contain'/>

                            <figcaption className='font-dangrek text-center text-base sm:text-xl leading-tight text-neutral-900 mt-2'>
                                {car.name}
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </div>
    );
}
