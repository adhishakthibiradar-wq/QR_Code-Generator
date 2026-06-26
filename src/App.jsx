import React, { useEffect, useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { toPng } from "html-to-image";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [size, setSize] = useState(300);
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [darkMode, setDarkMode] = useState(false);

  const qrRef = useRef();

  const downloadQR = () => {
    if (!text) return;

    toPng(qrRef.current)
      .then((dataUrl) => {
        const link = document.createElement("a");
        link.download = "qr-code.png";
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => console.log(err));
  };

   const copyText = () => {
    navigator.clipboard.writeText(text);
    alert("Copied successfully!");
  };
  return (
    <div className={`container ${darkMode ? "dark" : ""}`}>
      <h1>Smart QR Generator</h1>

<p className="subtitle">
Generate, customize and download QR codes instantly.
</p>
      <button
  className="theme-btn"
  onClick={() => setDarkMode(!darkMode)}
>
  {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
</button>

      <textarea
  placeholder="Enter URL orText"
  value={text}
  onChange={(e) => setText(e.target.value)}
  rows="10"
/>

      <select
        value={size}
        onChange={(e) => setSize(Number(e.target.value))}
      >
        <option value="200">200 x 200</option>
        <option value="300">300 x 300</option>
        <option value="400">400 x 400</option>
      </select>
      <div className="color-section">
  <label>QR Color</label>
  <input
    type="color"
    value={fgColor}
    onChange={(e) => setFgColor(e.target.value)}
  />

  <label>Background Color</label>
  <input
    type="color"
    value={bgColor}
    onChange={(e) => setBgColor(e.target.value)}
  />
</div>

      {text && (
        <>
          <div className="qr-box" ref={qrRef}>
            <QRCodeCanvas
  value={text}
  size={size}
  fgColor={fgColor}
  bgColor={bgColor}
/>
          </div>
          <button onClick={copyText}>
             Copy Text
         </button>

          <button onClick={downloadQR}>
            Download QR
          </button>
        </>
      )}

      <div className="footer">
        <h3>Adishakti Biradar</h3>
        <p>adhishakthibiradar@gmail.com</p>

        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noreferrer"
          className="hero-btn"
        >
          Built for Digital Heroes
        </a>
      </div>
    </div>
  );
}

export default App;