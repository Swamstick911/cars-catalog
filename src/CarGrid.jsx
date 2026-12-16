import { useState, useRef, useEffect } from "react";

export default function CarGrid({ cars }) {
    const [car, setCar] = useState(null);
    const dialog = useRef(null);

    useEffect(() => {
        if (!car) return;
        dialog.current.showModal();
        const style = document.documentElement.style;
        const previous = style.overflow;
        style.overflow = 'hidden';

        return () => {
            style.overflow = previous;
        };
    }, [car]);

    return (
        <>
            <div className="grid grid-cols-2 md: grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6 mt-12">
                {cars.length === 0 && (
                    <p className="col-span-full text-center text-white">
                        No cars to match on these filters
                    </p>
                )}

                {cars.map((item) => {
                    <button key={item.id}
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setCar(item)}
                    className="flex flex-col items-center aspect-square min-w-0 bg-white border-2 border-red-600 p-3 cursor-pointer transition-transform duration-300 hover:scale-105 focus-visible:outline-4 focus-visible:outline-yellow-400">
                        <img src={item.image} alt="" loading="lazy" className="w-full min-h-0 flex-1 object-contain"/>
                        <span className="font-dangrek text-lg leading-tight text-neutral-900 mt-2">
                            {item.name}
                        </span>
                    </button>
                })}
            </div>

            {car && (
                <dialog ref={dialog} aria-labelledby="car-title"
                onClose={() => setCar(null)}
                onClick={(e) => {
                    if(e.target === e.currentTarget) {
                        e.currentTarget.close();
                    }
                }}
                className="m-auto w-[92%] max-w-lg max-h-[90dvh] overflow-y-auto rounded-2xl border-2 border-red-600 bg-[#250707] text-white shadow-2xl p-0 backdrop:bg-black/70 backdrop:backdrop-blur-sm">
                    <article>
                        <div className="relative bg-white p-5">
                            <button type="button"
                            aria-label="Close profile"
                            onClick={() => dialog.current.close()}
                            className="absolute top-3 right-3 bg-red-700 rounded-full size-10 text-2xl cursor-pointer hover:bg-red-800">
                                x
                            </button>

                            <img src={car.image} alt=""
                            className="w-full h-44 sm:h-56 object-contain"
                            />
                        </div>

                        <div className="p-5 space-y-4">
                            <h2 id="car-title" className="font-bungee text-2xl">
                                {car.name}

                                {car.raceNumber != null && (
                                    <span className="text-red-400 ml-2">
                                        #{car.raceNumber}
                                    </span>
                                )}
                            </h2>

                            <p className="text-red-200">
                                {car.color} {car.model}
                            </p>

                            <p>{car.description}</p>

                            <dl className="grid grid-cols-3 gap-2 text-center">
                                <Stat label="Power"
                                value={car.horsePower}
                                unit="HP"/>

                                <Stat label="Top speed"
                                value={car.topSpeed}
                                unit="mph"/>

                                <Stat label="Piston Cups"
                                value={car.pistonCups}/>
                            </dl>

                            <p>
                                <b>Movies</b> : {car.movies.join(', ')}
                            </p>

                            <p>
                                <b>Voice</b> : {car.voiceActor ?? "Unknown"}
                            </p>
                        </div>
                    </article>
                </dialog>
            )}
        </>
    );
}

function Stat({ label, value, unit = '' }) {
    return (
        <div className="bg-white/10 rounded-lg py-3">
            <dt className="text-sm text-red-200">
                {label}
            </dt>

            <dd className="font-dangrek text-lg">
                {value == null ? '-' : value + unit}
            </dd>
        </div>
    );
}