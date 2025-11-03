import React from "react";

const App = () => {
  return (
    <div className="main overflow-x-hidden p-3 font-[gilroy] bg-zinc-950 flex flex-col items-center">
      <section className="section1 md:h-[90vh] flex flex-col md:flex-row gap-3 md:gap-8 mb-8">
        <div className="img ">
          <img
            className="object-cover md:h-full w-full rounded-2xl"
            src="https://assets-global.website-files.com/63cffb7c16ab3347fc9734c8/63d2cb2934d35c4b4c5b51da_studio-hero-p-1600.webp"
          />
        </div>
        <div className="bottom rounded-2xl bg-zinc-900 text-white p-6 flex flex-col md:justify-between gap-12 md:gap-16">
                <p className="font-[monument] text-medium">STUDIO</p>
                <div className="text flex flex-col gap-4 md:gap-8">
                    <h1 className="text-5xl leading-12">How We Help Fashion Brands Stand Out</h1>
                    <p className="text-zinc-400 font-medium">We help fashion brands stand out with our expertise in branding, marketing, and creative
                        solutions that captivate audiences and differentiate brands.</p>
                    <button className="story-btn flex items-center gap-2 mt-4 text-sm">
                        <svg width="32" height="32" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"
                            stroke-linejoin="round">
                            <circle cx="16" cy="16" r="14" stroke="#666" stroke-width="1" />
                            <path d="M16 9v14M11 17l5 6 5-6" />
                        </svg>
                        <span>OUR STORY</span>
                    </button>

                </div>
            </div>
      </section>
      <section className="section1 md:h-[90vh] flex flex-col md:flex-row gap-3 md:gap-8 mb-18">
        <div className="img">
          <img
            className="object-cover md:h-full w-full rounded-2xl"
            src="https://assets-global.website-files.com/63cffb7c16ab3347fc9734c8/63d2cb2934d35c4b4c5b51da_studio-hero-p-1600.webp"
          />
        </div>
        <div className="bottom rounded-2xl bg-zinc-900 text-white p-6 flex flex-col md:justify-between gap-12 md:gap-16">
                <p className="font-[monument] text-medium">STUDIO</p>
                <div className="text flex flex-col gap-4 md:gap-8">
                    <h1 className="text-5xl leading-12">How We Help Fashion Brands Stand Out</h1>
                    <p>We help fashion brands stand out with our expertise in branding, marketing, and creative
                        solutions that captivate audiences and differentiate brands.</p>
                    <button className="story-btn flex items-center gap-2 mt-4 text-sm">
                        <svg width="32" height="32" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"
                            stroke-linejoin="round">
                            <circle cx="16" cy="16" r="14" stroke="#666" stroke-width="1" />
                            <path d="M16 9v14M11 17l5 6 5-6" />
                        </svg>
                        <span>OUR STORY</span>
                    </button>

                </div>
            </div>
      </section>
    </div>
  );
};

export default App;
