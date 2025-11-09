import React, { useState, useEffect, useRef } from "react";
import { Image, Transformer } from "react-konva";

function ImageElement({ id, x, y, src, width, height, onClick, onDragEnd, draggable, isSelected, onTransform, rotation }) {
  const [image, setImage] = useState(null);
  const imageRef = useRef(null);
  const transformerRef = useRef(null);

  useEffect(() => {
    const img = new window.Image();
    img.src = src;
    img.onload = () => setImage(img);
  }, [src]);

  useEffect(() => {
    if (isSelected && transformerRef.current) {
      transformerRef.current.nodes([imageRef.current]);
      transformerRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  return (
    <>
      <Image
        ref={imageRef}
        id={id}
        x={x}
        y={y}
        image={image}
        width={width}
        height={height}
        draggable={draggable}
        rotation={rotation}
        onClick={onClick}
        onDragEnd={(e) => draggable && onDragEnd(e.target.x(), e.target.y())}
        onTransformEnd={(e) => {
          const node = imageRef.current;
          const scaleX = node.scaleX();
          const scaleY = node.scaleY();

          onTransform({
            id,
            x: node.x(),
            y: node.y(),
            width: node.width() * scaleX, 
            height: node.height() * scaleY,
            rotation: node.rotation(), 
          });

          node.scaleX(1);
          node.scaleY(1);
        }}
      />
      {isSelected && <Transformer ref={transformerRef} />}
    </>
  );
}

export default ImageElement;
