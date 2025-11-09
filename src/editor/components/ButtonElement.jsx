import React, { useRef, useEffect, useState } from "react";
import { Rect, Text, Group, Transformer } from "react-konva";

function ButtonElement({
  id,
  x,
  y,
  text,
  width: propWidth,
  height: propHeight,
  backgroundColor,
  textColor,
  onClick,
  onDragEnd,
  onTransform,
  draggable,
  isSelected,
  rotation,
}) {
  const groupRef = useRef(null);
  const transformerRef = useRef(null);

  const [width, setWidth] = useState(propWidth);
  const [height, setHeight] = useState(propHeight);

  useEffect(() => {
    setWidth(propWidth);
    setHeight(propHeight);
  }, [propWidth, propHeight]);

  useEffect(() => {
    if (isSelected && transformerRef.current) {
      transformerRef.current.nodes([groupRef.current]);
      transformerRef.current.getLayer().batchDraw();
    }
  }, [isSelected, width, height]);

  return (
    <>
      <Group
        ref={groupRef}
        x={x}
        y={y}
        draggable={draggable}
        rotation={rotation}
        onClick={draggable ? onClick : undefined}
        onDragEnd={(e) => draggable && onDragEnd(e.target.x(), e.target.y())}
        onTransformEnd={() => {
          const node = groupRef.current;
          const scaleX = node.scaleX();
          const scaleY = node.scaleY();

          const newWidth = propWidth * scaleX;
          const newHeight = propHeight * scaleY;
          
          setWidth(newWidth);
          setHeight(newHeight);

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
          
          if (transformerRef.current) {
            transformerRef.current.getLayer().batchDraw();
          }
        }}
      >
        <Rect width={width} height={height} fill={backgroundColor} cornerRadius={4} />
        <Text
          text={text}
          width={width}
          height={height}
          align="center"
          verticalAlign="middle"
          fill={textColor}
          fontSize={16}
          fontStyle="bold"
        />
      </Group>
      {isSelected && <Transformer ref={transformerRef} />}
    </>
  );
}

export default ButtonElement;
