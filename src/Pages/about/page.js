import sal from "@/../public/assets/sal.png"
import Image from "next/image";

export default function AboutMe() {
  return (
    <section className="bg-[#242424] py-12 px-12">
      <div className="w-full mx-auto px-6">
        {/* Title */}
        <h2 className="text-4xl font-bold text-center mb-12 text-white">
          About <span className="text-red-500">Me</span>
        </h2>

        {/* Content */}
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left: Profile Image */}
          <div className="flex-shrink-0">
            <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-[#ADADAD] shadow-[0_0_30px_5px_rgba(150,150,150,0.7)] flex items-center justify-center">
              <Image
                src={sal} // put your image in /public folder
                alt="Profile"
                width={200}
                height={200}
                className="object-cover"
              />
            </div>
          </div>


          {/* Right: Text Content */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-semibold mb-3 text-white">Developer</h3>
            <p className="text-[#808080] leading-relaxed mb-6">
              I hold a Bachelor’s degree in Computer Science from the Royal University of Phnom Penh and have experience developing both web and mobile applications. As a full stack developer, I am skilled in working across the entire technology stack and enjoy taking on challenges that allow me to deliver complete, efficient solutions. I am now seeking an opportunity to contribute my expertise and grow with your company, and I believe my background aligns well with this position.
            </p>

            <button className="bg-blue-700 text-white font-medium text-lg px-6 py-3 rounded-xl hover:scale-110 duration-150 cursor-pointer
                   hover:bg-blue-800 transition w-fit 
                   hover:shadow-[0_0_30px_5px_rgba(150,150,150,0.7)]">
              See More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
