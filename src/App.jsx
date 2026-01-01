import React, {useState} from "react";

function MouseTracker({render}) {
  const [position, setPosition] = useState ({x:0, y:0});

  return (
    <div style={{ height:"100%" }}
    onMouseMove={(e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    }}
    >
      {render(position)}
    </div>
  );
}

function App(){
  return(
    <div style={{ height: "100vh" }}>
      <MouseTracker
      render={(position) => (
        <h1>
          Mouse position: ({position.x}, {position.y})
        </h1>
      )}
      />
    </div>
  );
}

export default App;