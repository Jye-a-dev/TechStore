import React from "react";
import AnimatedBackground from "./animatedBackground";
import HeroContent from "./heroContent";

const HeroSection: React.FC = () => {
  return (
    <AnimatedBackground>
      <section className="text-white py-20 text-center">
        <HeroContent />
      </section>
    </AnimatedBackground>
  );
};

export default HeroSection;
