import React from 'react';

const CheckIcon = () => (
    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 flex-shrink-0 mr-3 md:mr-4 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
);

const BeneficiosYBonos = () => {
    return (
        <>
            {/* Parte 1: Las 5 Categorías (El Problema Resuelto) */}
            <section className="bg-white py-12 md:py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-slate-900 mb-8 md:mb-12">
                        ¿Qué vas a encontrar dentro de este recetario?
                    </h2>
                    <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 md:p-10 shadow-sm border border-slate-100">
                        <ul className="space-y-6 md:space-y-8">
                            <li className="flex items-start">
                                <CheckIcon />
                                <p className="text-slate-800 text-lg sm:text-xl md:text-2xl leading-snug">
                                    <strong className="text-slate-900">Desayunos Energéticos:</strong> Comienza tu día sin picos de glucosa.
                                </p>
                            </li>
                            <li className="flex items-start">
                                <CheckIcon />
                                <p className="text-slate-800 text-lg sm:text-xl md:text-2xl leading-snug">
                                    <strong className="text-slate-900">Almuerzos Contundentes:</strong> Platos familiares para no cocinar doble.
                                </p>
                            </li>
                            <li className="flex items-start">
                                <CheckIcon />
                                <p className="text-slate-800 text-lg sm:text-xl md:text-2xl leading-snug">
                                    <strong className="text-slate-900">Cenas Ligeras:</strong> Recetas reparadoras para un descanso profundo.
                                </p>
                            </li>
                            <li className="flex items-start">
                                <CheckIcon />
                                <p className="text-slate-800 text-lg sm:text-xl md:text-2xl leading-snug">
                                    <strong className="text-slate-900">Snacks Rápidos:</strong> Calma la ansiedad de media tarde de forma segura.
                                </p>
                            </li>
                            <li className="flex items-start">
                                <CheckIcon />
                                <p className="text-slate-800 text-lg sm:text-xl md:text-2xl leading-snug">
                                    <strong className="text-slate-900">Postres Deliciosos:</strong> Disfruta del dulce sin culpa ni remordimientos.
                                </p>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Parte 2: La Oferta de Bonos (El Anclaje) */}
            <section className="bg-yellow-50 py-12 md:py-20 px-4">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-red-600 mb-10 md:mb-16 leading-tight">
                        🎁 ADEMÁS, SI COMPRAS HOY TE LLEVAS ESTOS 4 BONOS TOTALMENTE GRATIS
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
                        {/* Bono 1 */}
                        <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col items-center text-center border border-yellow-100 p-6 md:p-8 transform hover:-translate-y-1">
                            <div className="h-48 md:h-56 flex items-center justify-center mb-6 w-full">
                                <img src="/images/bono-1.png" alt="Bono 1" className="h-full w-full object-contain mx-auto drop-shadow-md" />
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-3">
                                Bono 1
                            </h3>
                            <p className="text-slate-600 font-medium text-base md:text-lg">
                                <span className="line-through text-red-500 mr-2">Valorado en $15 USD</span>
                                <span className="text-green-600 font-black block mt-1 sm:mt-0 sm:inline">Hoy GRATIS</span>
                            </p>
                        </div>

                        {/* Bono 2 */}
                        <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col items-center text-center border border-yellow-100 p-6 md:p-8 transform hover:-translate-y-1">
                            <div className="h-48 md:h-56 flex items-center justify-center mb-6 w-full">
                                <img src="/images/bono-2.png" alt="Bono 2" className="h-full w-full object-contain mx-auto drop-shadow-md" />
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-3">
                                Bono 2
                            </h3>
                            <p className="text-slate-600 font-medium text-base md:text-lg">
                                <span className="line-through text-red-500 mr-2">Valorado en $15 USD</span>
                                <span className="text-green-600 font-black block mt-1 sm:mt-0 sm:inline">Hoy GRATIS</span>
                            </p>
                        </div>

                        {/* Bono 3 */}
                        <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col items-center text-center border border-yellow-100 p-6 md:p-8 transform hover:-translate-y-1">
                            <div className="h-48 md:h-56 flex items-center justify-center mb-6 w-full">
                                <img src="/images/bono-3.png" alt="Bono 3" className="h-full w-full object-contain mx-auto drop-shadow-md" />
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-3">
                                Bono 3
                            </h3>
                            <p className="text-slate-600 font-medium text-base md:text-lg">
                                <span className="line-through text-red-500 mr-2">Valorado en $15 USD</span>
                                <span className="text-green-600 font-black block mt-1 sm:mt-0 sm:inline">Hoy GRATIS</span>
                            </p>
                        </div>

                        {/* Bono 4 */}
                        <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col items-center text-center border border-yellow-100 p-6 md:p-8 transform hover:-translate-y-1">
                            <div className="h-48 md:h-56 flex items-center justify-center mb-6 w-full">
                                <img src="/images/bono-4.png" alt="Bono 4" className="h-full w-full object-contain mx-auto drop-shadow-md" />
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-3">
                                Bono 4
                            </h3>
                            <p className="text-slate-600 font-medium text-base md:text-lg">
                                <span className="line-through text-red-500 mr-2">Valorado en $15 USD</span>
                                <span className="text-green-600 font-black block mt-1 sm:mt-0 sm:inline">Hoy GRATIS</span>
                            </p>
                        </div>
                    </div>

                    {/* Parte 3: Segundo CTA */}
                    <div className="flex justify-center mt-8">
                        <a
                            href="https://go.hotmart.com/M104544148S?ap=0b38"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-black text-lg sm:text-xl py-4 sm:py-5 px-6 sm:px-12 rounded-xl shadow-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl active:scale-95 animate-pulse-slow text-center leading-tight inline-block"
                        >
                            <span>SÍ, QUIERO LAS 200 RECETAS + LOS 4 BONOS</span>
                            <br className="hidden sm:block" />
                            <span className="sm:inline-block sm:mt-1"> POR SOLO $17 USD</span>
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
};

export default BeneficiosYBonos;
