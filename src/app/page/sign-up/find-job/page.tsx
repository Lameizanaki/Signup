"use client";

import React, { useState } from "react";
// import "./index.css";
import navigate from "next/navigation";

export default function page() {
  // list of categories
  const lookingFor = [
    "UI Kits",
    "Design Systems",
    "Icon Sets",
    "Illustrations",
    "3D Assets",
    "Motion Templates",
    "Code Starters",
    "Components",
    "Email Templates",
    "Pitch Decks",
    "I'm not sure yet",
  ];

  const tools = [
    "Figma",
    "Sketch",
    "XD",
    "React",
    "Next.Js",
    "Tailwind",
    "Vue",
    "Svelte",
    "After Effects",
    "Blender",
    "Cinema 4D",
    "Notion",
    "I'm not sure yet",
  ];

  const [selected, setSelected] = useState<string[]>([]);

  // Toggle button on/off
  const toggleSelect = (item: string) => {
    if (selected.includes(item)) {
      setSelected(selected.filter((i) => i !== item));
    } else {
      setSelected([...selected, item]);
    }
  };

  // Remove using small X tag
  const removeSelected = (item: string) => {
    setSelected(selected.filter((i) => i !== item));
  };

  return (
    <div className="w-full">
      <img src="/logo.png" alt="logo" id="logo" />
      <div className="center-page">
        <div className="container">
          {/* Close button */}
          <button className="x">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M12 4L4 12" stroke="#0A0A0A" strokeWidth="1.3" />
              <path d="M4 4L12 12" stroke="#0A0A0A" strokeWidth="1.3" />
            </svg>
          </button>

          <div className="header">
            <h2>Tell us what you're into</h2>
          </div>
          <p className="paragraph">
            We'll personalize your feed and shortcuts. You can change this
            anytime.
          </p>

          {/* Selected tags display */}
          <div className="selected-container">
            {selected.map((item) => (
              <div key={item} className="selected-tag">
                {item}
                <button
                  className="remove-tag"
                  onClick={() => removeSelected(item)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* First category */}
          <h3 className="h3">What are you looking for?</h3>
          {lookingFor.map((item) => (
            <button
              key={item}
              className={`button ${selected.includes(item) ? "selected" : ""}`}
              onClick={() => toggleSelect(item)}
            >
              {item}
            </button>
          ))}

          {/* Second category */}
          <h3 className="h3">Which tools/stack do you use?</h3>
          {tools.map((item) => (
            <button
              key={item}
              className={`button ${selected.includes(item) ? "selected" : ""}`}
              onClick={() => toggleSelect(item)}
            >
              {item}
            </button>
          ))}

          <div className="continue">
            <button className="continue-btn">Continue</button>
          </div>

          <div className="skip-btn">
            <button>Skip for now</button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Arimo:ital,wght@0,400..700;1,400..700&display=swap");

        html,
        body,
        #root {
          height: 100%;
          margin: 0;
          font-family: "Arimo", sans-serif;
        }

        #logo {
          display: block;
          margin: 0 auto 0 auto;
          width: 250px;
          height: auto;
        }

        /* Flexbox for center page */
        .center-page {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          background-color: #ffffff;
          padding: 0 20px 40px 20px;
          /* Added some padding for responsiveness */
        }

        /* Container styles with responsiveness */
        .container {
          position: relative;
          background-color: rgb(255, 255, 255);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
          border-radius: 12px;
          height: auto;
          width: 100%;
          max-width: 650px;
          /* Set max-width for larger screens */
          padding: 32px;
          box-sizing: border-box;
          /* Ensure padding doesn't affect width */
        }

        .paragraph {
          color: #6b7280;
          margin-top: 12px;
        }

        h2 {
          font-size: 28px;
        }

        .h3 {
          margin-top: 30px;
          margin-bottom: 12px;
          font-size: 16px;
        }

        .button {
          background-color: #eef2f7ff;
          color: #364153;
          border: none;
          font-size: 12px;
          padding: 10px 15px 10px 15px;
          margin: 5px;
          border-radius: 25px 25px 25px 25px;

          transition: background-color 0.3s ease;
        }

        .button:hover {
          opacity: 70%;
        }

        .button:active {
          opacity: 40%;
        }

        .selected-container {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 20px;
          margin-top: 10px;
        }

        .button.selected {
          background-color: #d92ad0;
          /* green when active */
          color: white;
        }

        .selected-tag {
          display: flex;
          align-items: center;
          background-color: white;
          border: 1px solid #d92ad0;
          color: #d92ad0;
          padding: 8px 12px;
          border-radius: 20px;
          font-size: 12px;
        }

        .remove-tag {
          background: none;
          border: none;
          margin-left: 6px;
          color: #d92ad0;
          font-size: 12px;
          cursor: pointer;
        }

        .skip-btn {
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 12px;
        }

        .skip-btn:active {
          opacity: 40%;
        }

        .continue {
          display: flex;
          justify-content: center;
        }

        .continue-btn {
          align-items: center;
          background: #d92ad0;
          color: white;
          border: none;
          border-radius: 25px 25px 25px 25px;
          padding: 10px;
          margin-top: 20px;
          margin-bottom: 20px;
          font-size: 14px;
          width: 574px;
        }

        .continue-btn:hover {
          opacity: 70%;
        }

        .continue-btn:active {
          opacity: 30%;
        }

        .x {
          position: absolute;
          top: 15px;
          right: 20px;
        }
      `}</style>
    </div>
  );
}
