import React from "react";
import HeadingIcon from '@mui/icons-material/TextFormatSharp';
import ParagraphIcon from '@mui/icons-material/ViewHeadlineSharp';
import ImageIcon from '@mui/icons-material/InsertPhotoSharp';
import ButtonIcon from '@mui/icons-material/RadioButtonUncheckedSharp';
import DividerIcon from '@mui/icons-material/Remove';
import WallpaperIcon from '@mui/icons-material/Wallpaper';
import CardIcon from '@mui/icons-material/CardTravel';
import ListIcon from '@mui/icons-material/FormatListNumbered';
import TableIcon from '@mui/icons-material/TableView';
import BoxIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CircleIcon from '@mui/icons-material/Brightness1';

const COMPONENTS = [
  { type: "Heading", text: "Heading", fontSize: 24, fontWeight: 500, fontFamily: 'Arial', fontStyle: 'bold', icon: <HeadingIcon /> },
  { type: "Paragraph", text: "Paragraph", fontSize: 16, fontWeight: 500, fontFamily: 'Arial', fontStyle: 'bold',icon: <ParagraphIcon /> },
  { type: "Image", src: "https://bheliftparts.com/cdn/shop/files/default-image_6cfc972e-af55-4b88-b66d-a028d62cf6b5.jpg?v=1721274244&width=1500", width: 100, height: 100, icon: <ImageIcon /> },
  { type: "Button", text: "Click Me", backgroundColor: "#007BFF", textColor: "#FFFFFF", width: 120, height: 40, icon: <ButtonIcon /> },
  { type: "Background", src: "https://images.unsplash.com/photo-1547628641-ec2098bb5812?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", width: 1100, height: 1100, icon: <WallpaperIcon /> },
];

function LeftSidebar() {
  const handleDragStart = (e, component) => {
    e.dataTransfer.setData("component", JSON.stringify(component));
    e.target.style.opacity = "0.5";
  };

  const handleDragEnd = (e) => {
    e.target.style.opacity = "1";
  };

  return (
    <div className="sidebar left-sidebar">
      <h3 style={{ color: 'black' }}>Components</h3>
      {COMPONENTS.map((comp, index) => (
        <div
          key={index}
          draggable
          onDragStart={(e) => handleDragStart(e, comp)}
          onDragEnd={handleDragEnd}
          className="draggable-item"
          style={{
            color: 'black',
            border: '2px solid #e5e5e5',
            margin: '20px 0px',
            borderRadius: '4px',
            padding: '6px',
            display: 'flex',
            alignItems: 'center',
            cursor: 'move',
          }}
        >
          <div style={{ marginRight: '8px', marginTop: '10px' }}>{comp.icon}</div>
          <div>{comp.type}</div>
        </div>
      ))}
    </div>
  );
}

export default LeftSidebar;
