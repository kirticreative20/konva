import React, { useEffect, useState } from "react";
import "./index.css";
import LeftSidebar from "./editor/sections/LeftSidebar";
import Topbar from "./editor/sections/Topbar";
import RightSidebar from "./editor/sections/RightSidebar";
import Canvas from "./editor/sections/Canvas";
import Preview from "./editor/sections/Preview";
// import defaultImage from './assets/images/logo-icon.png'
function MainEditor() {
  const [canvasElements, setCanvasElements] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [undoStack, setUndoStack] = useState([]); 
  const [redoStack, setRedoStack] = useState([]); 
  const [canvasSize, setCanvasSize] = useState({ width: 1200, height: 1100 });
  const originalSize = { width: 1200, height: 1100 };

  const defaultElements = [
    {
      id: "1",
      type: "Heading",
      text: "Welcome to  Canvas",
      x: 300,
      y: 200,
      fontSize: 30,
    },
    {
      id: "3",
      type: "Paragraph",
      text: "This is a sample paragraph. You can edit or move it.",
      x: 275,
      y: 260,
      fontSize: 20,
      textColor:'gray'
    },
    {
      id: "2",
      type: "Image",
      src: "https://bheliftparts.com/cdn/shop/files/default-image_6cfc972e-af55-4b88-b66d-a028d62cf6b5.jpg?v=1721274244&width=1500",
      x: 430,
      y: 340,
      width: 100,
      height: 100,
    },
    {
      id: "4",
      type: "Button",
      text: "Click Here",
      x: 430,
      y: 480,
      width: 100,
      height: 40,
      backgroundColor: "#4f46e5",
      textColor:'white'
    },
    {
      id:'5',
      type:'Background',
      src: "https://images.unsplash.com/photo-1547628641-ec2098bb5812?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      width: 1200,
      height:1100,
      x:0,
      y:0
    }
   
  ];

  useEffect(() => {
    const savedDesign = localStorage.getItem("canvasDesign");
    const savedSize = localStorage.getItem("canvasSize");
    if (savedDesign) {
      setCanvasElements(JSON.parse(savedDesign));
    }
    if (savedSize) {setCanvasSize(JSON.parse(savedSize));}
    else {
      setCanvasElements(defaultElements); 
    }
  

  }, []);

  const addElement = (newElement) => {
    setUndoStack([...undoStack, canvasElements]);

    setCanvasElements((prev) => [...prev, newElement]);
  };

  const updateElement = (id, updates) => {
    setUndoStack([...undoStack, canvasElements]);

    setCanvasElements((prev) =>
      prev.map((el) => (el.id === id ? { ...el, ...updates } : el))
    );
    if (selectedElement?.id === id) {
      setSelectedElement((prev) => ({ ...prev, ...updates }));
    }
  };

  const deleteElement = (id) => {
    setUndoStack([...undoStack, canvasElements]);

    setCanvasElements((prev) => prev.filter((el) => el.id !== id));
    setSelectedElement(null);
  };
  const updateCanvasSize = (newSize) => {
    setCanvasSize(newSize);
    localStorage.setItem("canvasSize", JSON.stringify(newSize));
    
  };
  const togglePreviewMode = () => {
    if (!isPreviewMode) {
      localStorage.setItem("canvasDesign", JSON.stringify(canvasElements));
      localStorage.setItem("canvasSize", JSON.stringify(canvasSize));
    }
    setIsPreviewMode(!isPreviewMode);

  };

  
  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const previousState = undoStack.pop();
    setRedoStack([canvasElements, ...redoStack]);
    setCanvasElements(previousState); 
  };

  
  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const nextState = redoStack.pop();
    setUndoStack([...undoStack, canvasElements]);
    setCanvasElements(nextState);
  };

  const onPublish = () => {
    console.log("publish");
  };

  return (
    <>
      <Topbar
        onPreviewClick={togglePreviewMode}
        onPublishClick={onPublish}
        isPreviewMode={isPreviewMode}
        onUndo={handleUndo} 
        onRedo={handleRedo} 
        undoStack={undoStack}  
        redoStack={redoStack}
      />
      <div className="app-container">
        {isPreviewMode ? (
          <Preview elements={canvasElements} canvasSize={canvasSize} originalSize={originalSize}/>
        ) : (
          <>
            <LeftSidebar addElement={addElement} />
            <div style={{ overflow: "auto" }}>
              <Canvas
                elements={canvasElements}
                setSelectedElement={setSelectedElement}
                updateElement={updateElement}
                addElement={addElement}
                isPreviewMode={isPreviewMode}
                handleUndo={handleUndo}
                handleRedo={handleRedo}
                canvasSize={canvasSize}
                updateCanvasSize={updateCanvasSize} 
              />
            </div>
            <RightSidebar
              element={selectedElement}
              updateElement={(updates) =>
                updateElement(selectedElement?.id, updates)
              }
              deleteElement={deleteElement}
            />
          </>
        )}
      </div>
    </>
  );
}

export default MainEditor;
