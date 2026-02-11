import { useEffect, useState } from "react";
import styled from "styled-components";

// Import all loader images in ascending order (8 images total)
import image1 from "../assets/loader/1.png";
import image2 from "../assets/loader/2.png";
import image3 from "../assets/loader/3.png";
import image4 from "../assets/loader/4.png";
import image5 from "../assets/loader/5.png";
import image6 from "../assets/loader/6.png";
import image7 from "../assets/loader/7.png";
import image8 from "../assets/loader/8.png";

/* ================== Styled Components ================== */

const Wrapper = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: var(--bg-primary);
`;

const LoaderContainer = styled.div`
  position: relative;
  width: 75px;
  height: 75px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const CircularLoader = styled.svg`
  position: absolute;
  width: 75px;
  height: 75px;
  transform-origin: center;
  animation: rotate4 2s linear infinite;

  .loader-circle {
    fill: none;
    stroke: var(--green-primary);
    stroke-width: 3;
    stroke-dasharray: 2, 200;
    stroke-dashoffset: 0;
    stroke-linecap: round;
    animation: dash4 1.5s ease-in-out infinite;
  }

  @keyframes rotate4 {
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes dash4 {
    0% {
      stroke-dasharray: 1, 200;
      stroke-dashoffset: 0;
    }

    50% {
      stroke-dasharray: 90, 200;
      stroke-dashoffset: -35px;
    }

    100% {
      stroke-dashoffset: -125px;
    }
  }
`;

const ImageContainer = styled.div`
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;
`;

const PlantImage = styled.img<{ $isActive: boolean }>`
  position: absolute;
  width: 50px;
  height: 50px;
  object-fit: contain;
  object-position: center;
  opacity: ${({ $isActive }) => ($isActive ? 1 : 0)};
  transition: opacity 0.15s ease-in-out;
  top: 0;
  left: 0;
`;

/* ================== Component ================== */

const Loader = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Array of images in proper growth sequence (empty pot -> flowering plant)
  const images = [
    image1,
    image2,
    image3,
    image4,
    image5,
    image6,
    image7,
    image8,
  ];

  useEffect(() => {
    // Cycle through images every 187.5ms (8 images * 187.5ms = 1.5 seconds total)
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => {
        // Loop back to start after last image
        if (prevIndex >= images.length - 1) {
          return 0;
        }
        return prevIndex + 1;
      });
    }, 187.5);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <Wrapper>
      <LoaderContainer>
        {/* Circular Loader SVG */}
        <CircularLoader viewBox="25 25 50 50">
          <circle cx={50} cy={50} r={20} className="loader-circle" />
        </CircularLoader>

        {/* Plant Animation in Center */}
        <ImageContainer>
          {images.map((img, index) => (
            <PlantImage
              key={index}
              src={img}
              alt={`Plant growth stage ${index + 1}`}
              $isActive={index === currentImageIndex}
            />
          ))}
        </ImageContainer>
      </LoaderContainer>
    </Wrapper>
  );
};

export default Loader;
