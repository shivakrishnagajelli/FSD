'use client';

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white pt-32 pb-20">
            <div className="max-w-4xl mx-auto px-4">
                {/* Header */}
                <header className="mb-20 text-center">
                    <h1 className="text-4xl md:text-5xl font-light italic mb-6 tracking-tight uppercase">Our Story</h1>
                    <div className="w-12 h-[1px] bg-black mx-auto mb-8"></div>
                    <p className="text-gray-500 uppercase tracking-[0.3em] text-[10px] font-bold">Est. 2026 — Redefining Luxury</p>
                </header>

                {/* Sections */}
                <div className="space-y-32">
                    {/* Philosophy */}
                    <section className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                        <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400 mb-8">The Philosophy</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-baseline">
                            <p className="text-2xl font-light leading-relaxed italic">
                                "We believe that true luxury lies in simplicity and the intentional removal of the unnecessary."
                            </p>
                            <p className="text-sm text-gray-600 leading-relaxed font-light">
                                MODERN SHOP was born from a desire to create a sanctuary of curated objects that resonate with the modern individual. We disregard transient trends in favor of timeless aesthetics and enduring quality. Every piece in our collection is a testament to the beauty of minimalism.
                            </p>
                        </div>
                    </section>

                    {/* Craftsmanship */}
                    <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                        <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400 mb-8">Craftsmanship</h2>
                        <div className="bg-neutral-50 p-12 md:p-20">
                            <div className="max-w-2xl">
                                <p className="text-sm text-gray-600 leading-relaxed font-light mb-8">
                                    Our collection is the result of close collaborations with world-class artisans and independent studios. We prioritize traditional techniques elevated by modern precision. From the grain of the leather to the finish of the ceramic, every detail is scrutinized to ensure it meet our exacting standards.
                                </p>
                                <ul className="text-[10px] font-bold uppercase tracking-widest text-black space-y-4">
                                    <li className="flex items-center space-x-3">
                                        <span className="w-1 h-1 bg-black rounded-full"></span>
                                        <span>Ethically Sourced Materials</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <span className="w-1 h-1 bg-black rounded-full"></span>
                                        <span>Small-Batch Production</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <span className="w-1 h-1 bg-black rounded-full"></span>
                                        <span>Hand-Finished Details</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* Sustainability */}
                    <section className="text-center animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
                        <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400 mb-8">Conscious Living</h2>
                        <p className="text-sm text-gray-600 leading-relaxed font-light max-w-xl mx-auto">
                            Sustainability isn't a feature; it's our foundation. We operate on a made-to-order or small-batch model to eliminate waste and ensure that every item produced has a purpose. Our packaging is 100% recyclable, and we are committed to carbon-neutral shipping by 2027.
                        </p>
                    </section>
                </div>

                {/* Closing */}
                <div className="mt-40 text-center pb-20 border-t border-gray-100 pt-20">
                    <p className="text-[10px] font-bold uppercase tracking-widest mb-4">Join the community</p>
                    <a href="mailto:journal@modernshop.com" className="text-2xl font-light italic hover:text-gray-500 transition-colors">
                        journal@modernshop.com
                    </a>
                </div>
            </div>
        </div>
    );
}
