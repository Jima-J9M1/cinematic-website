import React, { useRef, useEffect } from 'react';
import { styled } from 'styled-components';

const VideoContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: -1;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      135deg,
      rgba(0, 0, 0, 0.7) 0%,
      rgba(0, 0, 0, 0.5) 50%,
      rgba(0, 0, 0, 0.8) 100%
    );
    z-index: 1;
  }
`;

const Video = styled.video`
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.3) contrast(1.2) saturate(0.8);
`;

const FallbackBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: 
    radial-gradient(circle at 20% 80%, rgba(0, 255, 136, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(0, 204, 102, 0.1) 0%, transparent 50%),
    linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #000000 100%);
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: 
      radial-gradient(circle at 25% 25%, rgba(0, 255, 136, 0.05) 0%, transparent 50%),
      radial-gradient(circle at 75% 75%, rgba(0, 204, 102, 0.05) 0%, transparent 50%);
    animation: float 20s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    33% { transform: translateY(-20px) rotate(1deg); }
    66% { transform: translateY(20px) rotate(-1deg); }
  }
`;

const ParticleOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  pointer-events: none;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: 
      radial-gradient(2px 2px at 20px 30px, #00ff88, transparent),
      radial-gradient(2px 2px at 40px 70px, #00cc6a, transparent),
      radial-gradient(1px 1px at 90px 40px, #00ff88, transparent),
      radial-gradient(1px 1px at 130px 80px, #00cc6a, transparent),
      radial-gradient(2px 2px at 160px 30px, #00ff88, transparent);
    background-repeat: repeat;
    background-size: 200px 100px;
    animation: sparkle 4s linear infinite;
    opacity: 0.6;
  }
  
  @keyframes sparkle {
    0% { transform: translateX(0px); }
    100% { transform: translateX(-200px); }
  }
`;

const BackgroundVideo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.playbackRate = 0.5; // Slow down the video for cinematic effect
      video.loop = true;
      video.muted = true;
      video.play().catch(() => {
        // If video fails to play, we'll use the fallback background
        console.log('Video autoplay failed, using fallback background');
      });
    }
  }, []);

  return (
    <VideoContainer>
      <Video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        poster="/api/placeholder/1920/1080/000000/00ff88?text=Loading..."
      >
        {/* For now, we'll use a placeholder. In production, you'd add your video source */}
        <source src="/api/placeholder/1920/1080/000000/00ff88?text=Video+Background" type="video/mp4" />
        Your browser does not support the video tag.
      </Video>
      
      <FallbackBackground />
      <ParticleOverlay />
    </VideoContainer>
  );
};

export default BackgroundVideo;
