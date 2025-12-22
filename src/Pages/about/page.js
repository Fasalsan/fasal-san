import sal from "@/../public/assets/sal.png"
import Image from "next/image";

export default function AboutMe() {
  return (
    <section className="bg-[#242424] py-8 sm:py-12 px-4 sm:px-6 md:px-12">
      <div className="w-full max-w-7xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-12 text-white">
          About <span className="text-red-500">Me</span>
        </h2>

        {/* Content */}
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
          {/* Left: Profile Image */}
          <div className="flex-shrink-0">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-[#ADADAD] shadow-[0_0_30px_5px_rgba(150,150,150,0.7)] flex items-center justify-center">
              <Image
                src={sal} // put your image in /public folder
                alt="Profile"
                width={256}
                height={256}
                className="object-cover"
              />
            </div>
          </div>


          {/* Right: Text Content */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 text-white">Developer</h3>
            <p className="text-[#808080] text-sm sm:text-base leading-relaxed mb-6">
              I hold a Bachelor&apos;s degree in Computer Science from the Royal University of Phnom Penh and have experience developing both web and mobile applications. As a full stack developer, I am skilled in working across the entire technology stack and enjoy taking on challenges that allow me to deliver complete, efficient solutions. I am now seeking an opportunity to contribute my expertise and grow with your company, and I believe my background aligns well with this position.
            </p>

            <button className="bg-blue-700 text-white font-medium text-sm sm:text-base md:text-lg px-5 py-2.5 md:px-6 md:py-3 rounded-xl hover:scale-105 duration-150 cursor-pointer
                   hover:bg-blue-800 transition w-fit 
                   hover:shadow-[0_0_30px_5px_rgba(150,150,150,0.7)] active:scale-95">
              See More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
