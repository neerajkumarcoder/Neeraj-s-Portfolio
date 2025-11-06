import React from "react";
import { Typewriter } from "react-simple-typewriter";
// import Tilt from "react-parallax-tilt";
import profileImage from "../../assets/profilePhoto2.png";

export const About = () => {
  return (
    <section
      id="about"
      className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        {/* left side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          {/* greeting */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          {/* name */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Neeraj Kumar
          </h2>
          {/* skills heading with typing effects  */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 leading-tight text-[#8245ec]">
            <span className="text-white mr-2">I am a</span>
            <Typewriter
              words={[
                "Fullstack Developer",
                "App Developer",
                "UI/UX Designer",
                "Coder",
              ]}
              loop
              cursor
              cursorStyle="_"
              typeSpeed={100}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </h3>
          {/* about me paragraph */}
          <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed">
            I’m a passionate Full Stack Developer specializing in the MERN stack
            (MongoDB, Express.js, React, Node.js). I love building dynamic,
            responsive, and user-friendly web applications that deliver smooth
            digital experiences. My focus is on clean code, scalable
            architecture, and continuous learning to stay updated with modern
            technologies.
          </p>
          {/* Resume button  */}
          <a
            href="https://drive.google.com/file/d/127zENb_cLKdRVyeVgtAO-a-pM-W-J4dc/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105"
            style={{
              background: "linear-gradient(90deg, #8245ec, #a855f7)",
              boxShadow: "0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec",
            }}
          >
            DOWNLOAD CV
          </a>
        </div>
        {/* right side  */}

        <div className="md:w-1/2 flex justify-center md:justify-end ">
          <div
            className="relative aspect-square w-48 sm:w-64 md:w-[24rem] 
               border-4 border-purple-700 rounded-full overflow-hidden 
               drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            // tiltMaxAngleX={25}
            // tiltMaxAngleY={25}
            // perspective={1000}
            // scale={1.05}
            // transitionSpeed={1000}
            // gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Neeraj Kumar"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
