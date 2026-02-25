import React from 'react';

const CierreYGarantia = () => {
    return (
        <>
            {/* Parte 1: Prueba Social (Testimonios) */}
            <section className="bg-slate-50 py-12 md:py-20 px-4">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-slate-900 mb-10 md:mb-16 leading-tight">
                        Mira lo que dicen quienes ya están disfrutando de comer rico y sano...
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
                        {/* Testimonio 1 */}
                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md border border-slate-100 flex flex-col items-center text-center">
                            <div className="text-yellow-400 text-lg sm:text-xl md:text-2xl tracking-widest mb-4">
                                ⭐⭐⭐⭐⭐
                            </div>
                            <p className="text-slate-700 italic font-medium text-base md:text-lg mb-6 leading-relaxed flex-grow">
                                "Por fin pude volver a comer postre sin que se me dispare el azúcar. ¡A mi esposo le encantaron las recetas!"
                            </p>
                            <span className="font-bold text-slate-900 text-sm md:text-base border-t border-slate-100 pt-4 w-full">
                                María G.
                            </span>
                        </div>

                        {/* Testimonio 2 */}
                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md border border-slate-100 flex flex-col items-center text-center">
                            <div className="text-yellow-400 text-lg sm:text-xl md:text-2xl tracking-widest mb-4">
                                ⭐⭐⭐⭐⭐
                            </div>
                            <p className="text-slate-700 italic font-medium text-base md:text-lg mb-6 leading-relaxed flex-grow">
                                "Las opciones de almuerzos me salvaron, ya no tengo que cocinar una comida para mí y otra para mi familia."
                            </p>
                            <span className="font-bold text-slate-900 text-sm md:text-base border-t border-slate-100 pt-4 w-full">
                                Carmen L.
                            </span>
                        </div>

                        {/* Testimonio 3 */}
                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md border border-slate-100 flex flex-col items-center text-center">
                            <div className="text-yellow-400 text-lg sm:text-xl md:text-2xl tracking-widest mb-4">
                                ⭐⭐⭐⭐⭐
                            </div>
                            <p className="text-slate-700 italic font-medium text-base md:text-lg mb-6 leading-relaxed flex-grow">
                                "Los desayunos me dan la energía que necesito para todo el día y mi nivel de glucosa está más controlado."
                            </p>
                            <span className="font-bold text-slate-900 text-sm md:text-base border-t border-slate-100 pt-4 w-full">
                                Roberto S.
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Parte 2 y 3: La Garantía de Hierro y El Último Llamado a la Acción */}
            <section className="bg-slate-900 py-16 md:py-24 px-4 text-white">
                <div className="max-w-4xl mx-auto text-center">

                    {/* Logo/Icono Garantía */}
                    <div className="flex justify-center mb-6">
                        <span className="text-6xl sm:text-7xl drop-shadow-lg">🛡️</span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-8 text-white">
                        Garantía Incondicional de 7 Días
                    </h3>

                    <p className="text-slate-300 text-lg sm:text-xl md:text-2xl leading-relaxed mb-10 max-w-3xl mx-auto px-2">
                        Estamos tan seguros de que estas 200 recetas transformarán tu mesa, que tú asumes <strong className="text-white">CERO riesgos</strong>. Descarga el recetario, prueba las recetas y si en 7 días sientes que no es para ti, te devolvemos el <strong className="text-white">100% de tu dinero</strong>. Sin preguntas.
                    </p>

                    <p className="text-slate-400 text-sm sm:text-base font-medium mb-12">
                        Respaldado por Sanatura y la tecnología segura de Hotmart.
                    </p>

                    {/* Botón Final CTA */}
                    <div className="flex justify-center mb-8 w-full max-w-2xl mx-auto px-2">
                        <a
                            href="https://go.hotmart.com/M104544148S?ap=0b38"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-black text-lg sm:text-xl md:text-2xl py-5 sm:py-6 px-6 sm:px-12 rounded-xl shadow-[0_0_20px_rgba(22,163,74,0.3)] transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(22,163,74,0.5)] active:scale-95 animate-pulse-slow inline-block"
                        >
                            SÍ, QUIERO APROVECHAR LA OFERTA Y LOS BONOS HOY
                        </a>
                    </div>

                    {/* Métodos de pago */}
                    <div className="flex flex-col items-center justify-center opacity-60">
                        <p className="text-xs sm:text-sm text-slate-400 mb-3 uppercase tracking-widest font-semibold">
                            Pagos 100% Seguros y Encriptados
                        </p>
                        <div className="flex flex-wrap justify-center gap-3 items-center">
                            <div className="bg-white text-blue-900 font-extrabold px-3 py-1 rounded text-xs shadow-sm">VISA</div>
                            <div className="bg-white text-red-600 font-extrabold px-3 py-1 rounded text-xs shadow-sm flex items-center gap-1">
                                <div className="w-3 h-3 rounded-full bg-red-500 opacity-80"></div>
                                <div className="w-3 h-3 rounded-full bg-orange-400 opacity-80 -ml-2"></div>
                                MASTERCARD
                            </div>
                            <div className="bg-white text-blue-500 font-extrabold px-3 py-1 rounded text-xs shadow-sm">AMEX</div>
                            <div className="bg-slate-200 text-slate-800 font-extrabold px-3 py-1 rounded text-xs shadow-sm">PAYPAL</div>
                            <div className="bg-white text-red-500 font-extrabold px-3 py-1 rounded text-xs shadow-sm border-b-2 border-yellow-400">OXXO</div>
                            <div className="bg-sky-100 text-sky-800 font-extrabold px-3 py-1 rounded text-xs shadow-sm flex items-center gap-1">
                                <span className="text-sky-500">🤝</span> MERCADO PAGO
                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </>
    );
};

export default CierreYGarantia;
