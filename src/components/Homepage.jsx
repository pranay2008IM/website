import { useEffect, useRef } from "react";
import "../App.css";
import images from "../data/data.json";
import herovideo from "../video/hero.mp4";

/* ===============================
   Canvas Image Component
   =============================== */
function CanvasImage({ src, alt }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.crossOrigin = "anonymous";

    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      const dpr = window.devicePixelRatio || 1;

      canvas.width = img.width * dpr;
      canvas.height = img.height * dpr;

      canvas.style.width = "100%";
      canvas.style.height = "100%";

      ctx.scale(dpr, dpr);
      ctx.drawImage(img, 0, 0);
    };
  }, [src]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={alt}
      className="canvas-image"
    />
  );
}

/* ===============================
   Homepage Component
   =============================== */
function Homepage() {
  return (
    <div className="App">
      <div className="content">

        {/* Hero Video */}
        <div className="homevideodiv">
          <video
            src={herovideo}
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="gradeffecthome" />
        </div>

        {/* Image Grid */}
        <div className="image-grid">
          {images.map((image, index) => (
            <div
              key={index}
              className={`image-container ${image.size}`}
            >
              <CanvasImage
                src={image.url}
                alt={image.alt}
              />

              <div className={`image-overlay ${image.size}`}>
                <p>{image.overlayText}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Homepage;
