import '../App.css';
import images from'../data/data.json';
import herovideo from '../video/hero.mp4';
function Homepage(){
    return (
          <div className="App">
            <div className="content">
              <div className="homevideodiv">
                <video src={herovideo} autoPlay={true} muted={true} loop={true} ></video>
                <div className="gradeffecthome"></div>
              </div>
              <div className="image-grid">
                {images.map((image, index) => (
                  <div 
                    key={index} 
                    className={`image-container ${image.size}`}
                  >
                      <img 
                        src={image.url} 
                        alt={image.alt}
                        loading="lazy"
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