import React from 'react';

const HeroSection = () => {
    return (
        <section className="bg-slate-50 min-h-screen flex flex-col justify-center items-center px-4 py-12 md:py-20">
            <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center">
                {/* Pre-header */}
                <p className="text-red-700 font-bold text-xs sm:text-sm tracking-wider uppercase mb-4 md:mb-6">
                    Para personas con diabetes tipo 2 o prediabetes
                </p>

                {/* Headline (H1) */}
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight md:leading-tight mb-6">
                    Vuelve a disfrutar del placer de comer <span className="relative inline-block"><span className="relative z-10 text-red-600">sin miedo</span><span className="absolute bottom-0 left-0 w-full h-3 md:h-4 bg-yellow-300 opacity-50 -z-0"></span></span> a que tus niveles de azúcar se disparen.
                </h1>

                {/* Sub-headline */}
                <p className="text-base sm:text-lg md:text-xl text-slate-700 mb-8 max-w-2xl px-2">
                    Descubre el recetario con 200 preparaciones deliciosas y avaladas, diseñadas para que recuperes la variedad en tu mesa, evites complicaciones y elimines la frustración de comer siempre lo mismo.
                </p>

                {/* Image */}
                <div className="w-full max-w-sm md:max-w-md lg:max-w-lg mb-8 md:mb-10">
                    <img
                        src="/images/mockup-principal.png"
                        alt="Mockup del recetario 200 Recetas para Diabéticos"
                        className="w-full h-auto drop-shadow-2xl object-contain mx-auto transition-transform duration-500 hover:scale-105"
                    />
                </div>

                {/* CTA Button */}
                <a
                    href="https://go.hotmart.com/M104544148S?ap=0b38"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-black text-lg sm:text-xl py-4 sm:py-5 px-8 sm:px-12 rounded-xl shadow-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl active:scale-95 animate-pulse-slow text-center inline-block"
                >
                    SÍ, QUIERO LAS 200 RECETAS Y LOS 4 BONOS
                </a>

                {/* Trust Triggers */}
                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm text-slate-500 font-medium">
                    <span className="text-slate-600 font-bold">Precio Especial: $17 USD (Antes <span className="line-through">$29.99</span>)</span>
                    <span className="hidden sm:inline">|</span>
                    <span>🔒 Pago 100% Seguro</span>
                    <span className="hidden sm:inline">|</span>
                    <span>🛡️ Garantía de 7 Días</span>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
