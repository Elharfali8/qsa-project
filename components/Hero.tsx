import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative w-full min-h-[550px] md:min-h-[650px] flex items-center">

      {/* IMAGE */}
      <Image
        src="/assets/hero.jpg"
        alt="Food safety inspection"
        fill
        priority
        className="object-cover"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(31,122,77,0.95)_0%,rgba(31,122,77,0.85)_40%,rgba(31,122,77,0.3)_100%)] md:bg-[linear-gradient(90deg,rgba(31,122,77,0.95)_0%,rgba(31,122,77,0.85)_40%,rgba(31,122,77,0.2)_100%)]" />

      {/* CONTENT */}
      <div className="relative z-10 w-full container-custom px-6 md:px-4 lg:px-0">
        
        <div className="max-w-xl text-white text-center md:text-left mx-auto md:mx-0">

          {/* TITLE */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Experts en Hygiène et {' '}
            <br className="hidden md:block" />
            Sécurité Alimentaire
          </h1>

          {/* SUBTEXT */}
          <p className="mt-4 text-sm md:text-lg text-white/90">
            Audit, conseil et accompagnement pour l’agroalimentaire,
            l’hôtellerie-restauration, la production et la distribution.
          </p>

          {/* BUTTONS */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start w-[60%] md:w-auto mx-auto md:mx-0">

                {/* PRIMARY */}
                <button className="bg-white text-[#1F7A4D] px-6 py-3 rounded-full font-semibold shadow-md hover:bg-gray-100 transition w-full sm:w-auto cursor-pointer">
                    Demander un audit
                </button>

                {/* SECONDARY */}
                <button className="border border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-[#1F7A4D] transition w-full sm:w-auto cursor-pointer">
                    Nos services
                </button>

                </div>

        </div>
      </div>

    </section>
  );
};

export default Hero;