import React from 'react';

interface HelloWorldProps {
  message?: string;
  textColor?: string;
  backgroundColor?: string;
  fontSize?: string;
}

const HelloWorld: React.FC<HelloWorldProps> = ({ 
  message = "Hello, World!", 
  textColor = "#000000",
  backgroundColor = "#ffffff",
  fontSize = "16px"
}) => {
  return (
    <div 
      style={{ 
        color: textColor,
        backgroundColor: backgroundColor,
        fontSize: fontSize,
        padding: "16px",
        borderRadius: "8px",
        textAlign: "center",
        border: "1px solid #e0e0e0"
      }}
    >
      {message}
    </div>
  );
};

export default HelloWorld;
