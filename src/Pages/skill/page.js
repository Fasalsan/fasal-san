"use client";
import { PenTool, Layout, Grid } from "lucide-react"; // lucide-react icons
import { useEffect } from 'react';
import AOS from 'aos';

export default function Skills() {

  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration in ms
      once: true,     // whether animation should happen only once
    });
  }, []);

  const skills = [
    {
      icon: <PenTool size={40} className="text-red-500 mx-auto rotate-270" />,
      title: "Front-End Development",
      desc: "I have built and implemented several web and mobile projects, including banking apps, grocery stores, and e-commerce applications. I am skilled in creating responsive and interactive user interfaces using modern frameworks and tools, and I have a strong understanding of front-end architecture and best practices. I can efficiently turn designs into functional and high-quality web pages.",
    },
    {
      icon: <Layout size={40} className="text-red-500 mx-auto" />,
      title: "Back-End Development",
      desc: "I have developed the server-side logic, APIs, and database management for multiple projects, including banking systems, e-commerce platforms, and web applications. I am skilled in building scalable and secure back-end solutions using modern technologies and frameworks, integrating with databases, and ensuring smooth communication between client and server. I also have experience with authentication, authorization, and performance optimization to deliver reliable and efficient applications.",
    },
    {
      icon: <Grid size={40} className="text-red-500 mx-auto" />,
      title: "UX/UI Design",
      desc: "I have designed user interfaces and experiences for various projects, including banking apps, grocery stores, e-commerce platforms, and web applications. I am skilled in creating wireframes, prototypes, and high-fidelity designs, with a strong understanding of usability principles and user-centered design. I can effectively turn ideas into visually appealing and intuitive digital products.z",
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        <h2 className="text-4xl font-bold text-center mb-12 text-black">
          My <span className="text-red-500">Skills</span>
        </h2>

        {/* Cards */}


        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-gray-200 border-2 border-red-400 rounded-2xl p-6 text-center flex flex-col items-center shadow hover:shadow-lg transition"
              data-aos="flip-right"
              data-aos-delay={index * 200} // stagger animation for each card
            >
              {skill.icon}
              <h3 className="text-lg font-semibold mt-4 mb-3">
                {skill.title}
              </h3>
              <p className="text-gray-800 text-sm leading-relaxed mb-6">
                {skill.desc}
              </p>
              <button className="bg-red-500 text-white font-semibold px-8 py-3 rounded-xl shadow hover:bg-red-600 transition">
                Click
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
