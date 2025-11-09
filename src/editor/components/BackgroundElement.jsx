import React, { useRef, useEffect } from "react";
import { Image, Transformer } from "react-konva";
import useImage from "use-image";

function BackgroundElement({ 
  id, 
  src, 
  width, 
  height, 
  x, 
  y, 
  onClick, 
  draggable, 
  onDragEnd, 
  onTransform, 
  isSelected,
  rotation
}) {
  const [image] = useImage(src);
  const imageRef = useRef(null);
  const transformerRef = useRef(null);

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
        image={image}
        width={width}
        height={height}
        x={x}
        y={y}
        draggable={draggable}
        rotation={rotation}
        onClick={draggable ? onClick : undefined} 
        onDragEnd={(e) => onDragEnd && onDragEnd(e.target.x(), e.target.y())}
        onTransformEnd={() => {
          const node = imageRef.current;
          const scaleX = node.scaleX();
          const scaleY = node.scaleY();

          const newWidth = width * scaleX;
          const newHeight = height * scaleY;

          onTransform({
            id,
            x: node.x(),
            y: node.y(),
            width: newWidth,
            height: newHeight,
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

export default BackgroundElement;
