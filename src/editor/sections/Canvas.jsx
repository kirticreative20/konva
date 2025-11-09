import React, { useState } from "react";
import { Stage, Layer } from "react-konva";
import { ResizableBox } from "react-resizable";
import "react-resizable/css/styles.css";
import Heading from "../components/Heading";
import Paragraph from "../components/Paragraph";
import ImageElement from "../components/ImageElement";
import ButtonElement from "../components/ButtonElement";
import BackgroundElement from "../components/BackgroundElement";
function Canvas({ elements, setSelectedElement, updateElement, addElement, isPreviewMode, canvasSize, updateCanvasSize }) {
  const [undoStack, setUndoStack] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [selectedId,setSelectedId]=useState(null)
  const handleSelect = (el) => {
    setSelectedId(el.id);
    setSelectedElement(el);
  };
  const handleDeselect = (e) => {
    const clickedOnEmpty = e.target === e.target.getStage();
    if (clickedOnEmpty) {
      setSelectedId(null);
      setSelectedElement(null);
    }
  };

  
  const handleTransformUpdate = (updatedProps) => {
    updateElement(updatedProps.id, updatedProps);
  };


  const saveStateToUndoStack = (newElements) => {
    setUndoStack((prev) => [...prev, newElements]);
  };

  const handleResize = (event, { size }) => {
    saveStateToUndoStack(elements);

    const widthRatio = size.width / canvasSize.width;
    const heightRatio = size.height / canvasSize.height;

    elements.forEach((el) => {
      updateElement(el.id, {
        x: el.x * widthRatio,
        y: el.y * heightRatio,
        width: el.width ? el.width * widthRatio : undefined,
        height: el.height ? el.height * heightRatio : undefined,
      });
    });

    updateCanvasSize(size);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const componentData = e.dataTransfer.getData("component");
    if (!componentData) return;

    const component = JSON.parse(componentData);
    const rect = e.target.getBoundingClientRect();

    const newElement = {
      id: Date.now().toString(),
      ...component,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };

    saveStateToUndoStack(elements);

    if (component.type === "Background") {
      newElement.width = canvasSize.width;
      newElement.height = canvasSize.height;
    }

    addElement(newElement);
  };


  const handleDragOver = (e) => e.preventDefault();

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <ResizableBox
        width={canvasSize.width}
        height={canvasSize.height}
        minConstraints={[400, 300]}
        maxConstraints={[1200, Infinity]}
        onResizeStop={handleResize}
        resizeHandles={["n", "s", "e", "w", "ne", "nw", "se", "sw"]}
        className="resizable-canvas-container"
      >
        <div
          className="canvas"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          style={{
            width: "100%",
            height: "100%",
            position: "relative",
          }}
        >
          <Stage width={canvasSize.width} height={canvasSize.height} onMouseDown={handleDeselect} onTouchStart={handleDeselect}>
            <Layer>
              {elements.filter(el => el.type === "Background").map((el) => (
                 <BackgroundElement
                 key={el.id}
                 {...el}
                 draggable={!isPreviewMode}
                 isSelected={selectedId === el.id}
                 onClick={() => handleSelect(el)}
                 onTransform={handleTransformUpdate}
                 onDragEnd={(x, y) => updateElement(el.id, { x, y })}
               />
              ))}

              {elements.filter(el => el.type !== "Background").map((el) => {
                switch (el.type) {
                  case "Heading":
                    return (
                      <Heading
                        key={el.id}
                        {...el}
                        draggable={!isPreviewMode}
                        isSelected={selectedId === el.id}
                        onClick={() => handleSelect(el)}
                        onTransform={handleTransformUpdate}
                        onDragEnd={(x, y) => updateElement(el.id, { x, y })}
                      />
                    );
                    case "Paragraph":
                      return (
                        <Paragraph
                          key={el.id}
                          {...el}
                          draggable={!isPreviewMode}
                          isSelected={selectedId === el.id}
                          onClick={() => handleSelect(el)}
                          onTransform={handleTransformUpdate}
                          onDragEnd={(x, y) => updateElement(el.id, { x, y })}
                        />
                      );
                      case "Image":
                        return (
                          <ImageElement
                            key={el.id}
                            {...el}
                            draggable={!isPreviewMode}
                            isSelected={selectedId === el.id}
                            onClick={() => handleSelect(el)}
                            onTransform={handleTransformUpdate}
                            onDragEnd={(x, y) => updateElement(el.id, { x, y })}
                          />
                        );
                  case "Button":
                    return (
                      <ButtonElement
                        key={el.id}
                        {...el}
                        draggable={!isPreviewMode}
                        isSelected={selectedId === el.id}
                        onClick={() => handleSelect(el)}
                        onTransform={handleTransformUpdate}
                        onDragEnd={(x, y) => updateElement(el.id, { x, y })}
                      />
                    );
                    
                  default:
                    return null;
                }
              })}
            </Layer>
          </Stage>

        </div>
      </ResizableBox>
    </div>
  );
}

export default Canvas;
