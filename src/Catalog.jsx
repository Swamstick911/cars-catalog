import { useState } from 'react';
import catalogTop from './assets/catalog-top.png';
import cars from './cars';
import CarGrid from './CarGrid';

function matchesRange(value, range) {
    if (range === "") return true;
    if (value == null) return false;
    if (range === "0") return value === 0;

    if (range.endsWith("+")) {
        return value >= parseInt(range, 10);
    }

    const [min, max] = range.split("-").map(Number);
    
    return value >= min && value <= max;
}

export default function Catalog() {
    const [movie, setMovie] = useState("");
    const [hp, setHp] = useState("");
    const [cups, setCups] = useState("");

    const filteredCars = cars.filter(car => 
        (!movie || car.movies.includes(movie)) &&
        matchesRange(car.horsePower, hp) &&
        matchesRange(car.pistonCups, cups)
    );
    return (
        <div className='min-h-screen bg-linear-to-br from-[#00000] to-[#FF0000] pb-16 transparent-57'>
            <img src={catalogTop} alt="banner" className='w-full aspect-[5/2] object-cover object-bottom border-b-4 border-black' />

            <div className='relative mx-auto mt-10 w-[92%] sm:w-[78%] min-h-screen bg-[#250707] border-2 border-[#FF000] px-6 sm:px-10 pt-20 pb-10'>
                <h1 className='absolute top-0  left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#DA2121] px-6 py-3 font-bungee text-white text-xl sm:text-3xl md:text-4xl whitespace-nowrap'>
                    THE CARS UNIVERSE
                </h1>

                <div className='flex flex-wrap items-center justify-between gap-4 font-dangrek text-white text-xl sm:text-2xl'>
                    <span>Filter:</span>
                    <select aria-label="Movie" value={movie}
                        onChange={(e) => setMovie(e.target.value)}
                        className='bg-[#DA2121] rounded-md px-3 py-1 cursor-pointer'>
                        <option value="">Movie</option>
                        <option>Cars</option>
                        <option>Cars 2</option>
                        <option>Cars 3</option>
                    </select>

                    <select aria-label="Horsepower" value={hp}
                    onChange={(e) => setHp(e.target.value)}
                    className='bg-[#DA2121] rounded-md px-3 py-1 cursor-pointer'>
                        <option value="">H.P.</option>
                        <option>0-300</option>
                        <option>301-600</option>
                        <option>601-900</option>
                        <option>901+</option>
                    </select>

                    <select aria-label='Piston Cups' value={hp}
                        onChange={(e) => setCups(e.target.value)}
                        className='bg-[#DA2121] rounded-md px-3 py-1 cursor-pointer'>
                        <option value="">Piston Cups</option>
                        <option>0</option>
                        <option>1-3</option>
                        <option>4-6</option>
                        <option>7+</option>
                    </select>

                </div>

                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-12'>
                    <CarGrid cars={filteredCars} />
                </div>
            </div>
        </div>
    );
}
