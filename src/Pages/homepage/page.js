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
        <div className="min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-10 bg-black w-full">

            {/* Left Side (Text) */}
            <div className="md:w-1/2 space-y-6 text-center md:text-left order-2 md:order-1">
                <div className="flex flex-col gap-4">
                    <h1 className="text-2xl font-bold text-white">Hello It’s Me</h1>
                    <h2 className="text-5xl font-extrabold">
                        <span className="block text-white uppercase" data-aos="flip-left">
                            san fasal
                        </span>
                    </h2>
                    <h3 className="text-2xl font-semibold flex justify-center md:justify-start gap-3 text-white">
                        And I’m a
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

                <p className="text-[#525252] max-w-md mx-auto md:mx-0">
                    I’m SAN FASAL, a developer who loves turning ideas into powerful digital solutions. Whether it’s building applications, crafting clean code, or creating seamless user experiences, I believe that development brings ideas to life and connects people through technology. Take a look around — I hope my work inspires you as much as I’ve enjoyed building it.
                </p>

                {/* Social Icons */}
                <div className="flex flex-col pt-6 gap-9">
                    <div className="flex gap-5 text-[#696969] text-2xl justify-center md:justify-start">
                        {socialIcons.map((item) => (
                            <a
                                key={item.id}
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block p-2 cursor-pointer border-2 border-transparent rounded-full transition-all duration-300 transform hover:border-blue-700 hover:text-blue-700"
                            >
                                {item.icon}
                            </a>
                        ))}
                    </div>

                    {/* Download CV Button */}
                    <a
                        href="/assets/sample.pdf" download="MyPDF.pdf"
                        className="bg-blue-700 text-white font-bold text-lg px-6 py-3 rounded-xl hover:scale-110 duration-150 cursor-pointer hover:bg-blue-800 transition w-fit mx-auto md:mx-0 hover:shadow-[0_0_30px_5px_rgba(150,150,150,0.7)]">
                        Download CV
                    </a>

                </div>
            </div>

            {/* Right Side (Image) */}
            <div className="flex justify-center mb-10 md:mb-0 order-1 md:order-2">
                <div className="relative w-[280px] h-[280px] md:w-[450px] md:h-[450px] rounded-full shadow-[0_10px_80px_10px_rgba(150,150,150,0.7)] overflow-hidden flex items-center justify-center bg-[#242424]">
                    <Image
                        src={sal}
                        alt="Profile"
                        fill
                        className="object-scale-down"
                    />
                </div>
            </div>

        </div>
    );
}
