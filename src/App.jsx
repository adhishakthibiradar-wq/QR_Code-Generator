import React, { useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { toPng } from "html-to-image";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [size, setSize] = useState(300);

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

  return (
    <div className="container">
      <h1>QR Code Generator</h1>

      <input
        type="text"
        placeholder="Enter URL or Text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <select
        value={size}
        onChange={(e) => setSize(Number(e.target.value))}
      >
        <option value="200">200 x 200</option>
        <option value="300">300 x 300</option>
        <option value="400">400 x 400</option>
      </select>

      {text && (
        <>
          <div className="qr-box" ref={qrRef}>
            <QRCodeCanvas value={text} size={size} />
          </div>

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