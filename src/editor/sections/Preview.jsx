import React from "react";
import { Stage, Layer } from "react-konva";
import Heading from "../components/Heading";
import Paragraph from "../components/Paragraph";
import ButtonElement from "../components/ButtonElement";
import BackgroundElement from "../components/BackgroundElement";
function Preview({ elements, canvasSize }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "auto",
        width: "100%",
        background: "#f0f0f0"
      }}
    >
      <div
        style={{
          width: canvasSize.width,
          height: canvasSize.height,
          backgroundColor: "white",
          position: "relative",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
          borderRadius: "8px",
          overflow: "hidden",
          margin: "2%"
        }}
      >
        <Stage width={canvasSize.width} height={canvasSize.height}>
          <Layer>
            {elements
              .filter((el) => el.type === "Background")
              .map((el) => (
                <BackgroundElement
                  key={el.id}
                  {...el}
                 
                  draggable={false}
                />
              ))}

            {elements
              .filter((el) => el.type !== "Background")
              .map((el) => {
                switch (el.type) {
                  case "Heading":
                    return <Heading key={el.id} {...el} draggable={false} />;
                  case "Paragraph":
                    return <Paragraph key={el.id} {...el} draggable={false} />;
                  case "Button":
                    return <ButtonElement key={el.id} {...el} draggable={false} />;
                  
                  default:
                    return null;
                }
              })}
          </Layer>
        </Stage>
      </div>
    </div>
  );
}

export default Preview;
