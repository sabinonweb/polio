import "../hanger.css";

const photos = ["../assets/hero.png"];

export default function HangingPhotos() {
  return (
    <div className="hanger-container">
      <div className="rope"></div>

      <div className="photos">
        {photos.map((src, i) => (
          <div
            key={i}
            className="photo"
            style={{
              transform: `rotate(${Math.random() * 20 - 10}deg)`,
            }}
          >
            <div className="clip"></div>
            <img src={src} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
}
