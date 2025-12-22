"use client";
import { ReactTyped } from "react-typed";
import Image from "next/image";
import sal from "@/../public/assets/sal.png";
import { FaFacebookF, FaLinkedinIn, FaEnvelope, FaPaperPlane } from "react-icons/fa";
import { useEffect } from "react";
import AOS from "aos";

const socialIcons = [
    { id: 1, icon: <FaFacebookF />, link: "https://facebook.com/yourprofile" },
    { id: 2, icon: <FaLinkedinIn />, link: "https://linkedin.com/in/yourprofile" },
    { id: 3, icon: <FaEnvelope />, link: "mailto:youremail@example.com" },
    { id: 4, icon: <FaPaperPlane />, link: "https://t.me/yourtelegram" },
];

export default function HomePage() {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return (
        <div className="min-h-screen bg-black w-full flex items-center justify-center px-4 sm:px-6 md:px-12 lg:px-20 py-10">
            <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between">

                {/* Left Side (Text) */}
                <div className="md:w-1/2 space-y-4 md:space-y-6 text-center md:text-left order-2 md:order-1">
                    <div className="flex flex-col gap-3 md:gap-4">
                        <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-white">Hello It&apos;s Me</h1>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">
                            <span className="block text-white uppercase" data-aos="flip-left">
                                san fasal
                            </span>
                        </h2>
                        <h3 className="text-lg sm:text-xl md:text-2xl font-semibold flex flex-wrap justify-center md:justify-start gap-2 md:gap-3 text-white">
                            And I&apos;m a
                            <span>
                                <ReactTyped
                                    strings={["Developer", "UX UI Designer", "Graphic Designer"]}
                                    typeSpeed={200}
                                    backSpeed={150}
                                    backDelay={500}
                                    loop
                                    className="text-blue-700 font-bold"
                                />
                            </span>
                        </h3>
                    </div>

                    <p className="text-[#525252] text-sm sm:text-base max-w-md mx-auto md:mx-0 leading-relaxed">
                        I&apos;m SAN FASAL, a developer who loves turning ideas into powerful digital solutions. Whether it&apos;s building applications, crafting clean code, or creating seamless user experiences, I believe that development brings ideas to life and connects people through technology. Take a look around — I hope my work inspires you as much as I&apos;ve enjoyed building it.
                    </p>

                    {/* Social Icons */}
                    <div className="flex flex-col pt-4 md:pt-6 gap-6 md:gap-9">
                        <div className="flex gap-4 md:gap-5 text-[#696969] text-xl md:text-2xl justify-center md:justify-start">
                            {socialIcons.map((item) => (
                                <a
                                    key={item.id}
                                    href={item.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block p-2 md:p-3 cursor-pointer border-2 border-transparent rounded-full transition-all duration-300 transform hover:border-blue-700 hover:text-blue-700 active:scale-95"
                                    aria-label={`Social link ${item.id}`}
                                >
                                    {item.icon}
                                </a>
                            ))}
                        </div>

                        {/* Download CV Button */}
                        <a
                            href="/assets/simple.pdf" download="Fasal_CV.pdf"
                            className="bg-blue-700 text-white font-bold text-sm sm:text-base md:text-lg px-5 py-2.5 md:px-6 md:py-3 rounded-xl hover:scale-105 duration-150 cursor-pointer hover:bg-blue-800 transition w-fit mx-auto md:mx-0 hover:shadow-[0_0_30px_5px_rgba(150,150,150,0.7)] active:scale-95">
                            Download CV
                        </a>

                    </div>
                </div>

                {/* Right Side (Image) */}
                <div className="flex justify-center mb-8 md:mb-0 order-1 md:order-2">
                    <div className="relative w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] md:w-[380px] md:h-[380px] lg:w-[450px] lg:h-[450px] rounded-full shadow-[0_10px_80px_10px_rgba(150,150,150,0.7)] overflow-hidden flex items-center justify-center bg-[#242424]">
                        <Image
                            src={sal}
                            alt="Profile"
                            fill
                            className="object-scale-down"
                            priority
                        />
                    </div>
                </div>

            </div>
        </div>
    );
}
