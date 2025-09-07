
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

const EmojiItem = ({ src, alt }) => {
  const [count, setCount] = useState(0);

  return (
    <div className="emoji-item">
      <img
        src={src}
        alt={alt}
        onClick={() => setCount(count + 1)}
      />
      <p>Кліків: {count}</p>
    </div>
  );
};

const App = () => {
  const smiles = [
    { id: 1, src: "./smile/smile1.png", alt: "smaile1" },
    { id: 2, src: "./smile/smile2.png", alt: "smaile2" },
    { id: 3, src: "./smile/smile3.png", alt: "smaile3" },
    { id: 4, src: "./smile/smile4.png", alt: "smaile4" },
    { id: 5, src: "./smile/smile5.png", alt: "smaile5" },
  ];

  return (
    <div>
      <h1>Голосування за найкращий смайлик</h1>
      <div id="containerSmile">
        {smiles.map((smile) => (
          <EmojiItem key={smile.id} src={smile.src} alt={smile.alt} />
        ))}
      </div>
    </div>
  );
};

const root = createRoot(document.getElementById("root"));
root.render(<App />);

