import React, { useRef, useEffect } from "react";
import { Text, Transformer } from "react-konva";

function Heading({ id, x, y, text, fontSize,fontFamily,fontWeight,textStyle, textColor, onClick, onDragEnd, draggable, isSelected, onTransform, width,height, rotation }) {
  const textRef = useRef(null);
  const transformerRef = useRef(null);

  useEffect(() => {
    if (isSelected && transformerRef.current) {
      transformerRef.current.nodes([textRef.current]);
      transformerRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  return (
    <>
      <Text
        ref={textRef}
        id={id}
        x={x}
        y={y}
        text={text}
        fontSize={fontSize}
        // fontStyle="bold"
        fontFamily={fontFamily}
        fontWeight={fontWeight}
        fontStyle={textStyle}
        fill={textColor || "black"}
        draggable={draggable}
        width={width} 
        height={height}
        wrap="word" 
        align="center"
        rotation={rotation} 
        onClick={onClick}
        onDragEnd={(e) => draggable && onDragEnd(e.target.x(), e.target.y())}
        onTransformEnd={(e) => {
          const node = textRef.current;
          const scaleX = node.scaleX();
          const scaleY = node.scaleY();

          onTransform({
            id,
            x: node.x(),
            y: node.y(),
            width: node.width() * scaleX, 
            fontSize: fontSize * scaleY, 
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

export default Heading;
