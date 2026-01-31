import "./App.css";

function App() {
  const greeting = () => {
    let name = prompt("Enter your name");
    if (name) {
      alert("Hello " + name);
    }
  };

  const changeBgColor = (color) => {
    document.body.style.backgroundColor = color;
  };

  const changeRandomColor = () => {
    let r = Math.round(Math.random() * 256);
    let g = Math.round(Math.random() * 256);
    let b = Math.round(Math.random() * 256);
    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
  };
  return (
    <>
      {" "}
      <div className="btn-wrapper">
        {" "}
        <button className="btn-primary" onClick={() => greeting()}>
          Button
        </button>{" "}
        <button className="btn-primary" onClick={() => changeBgColor("blue")}>
          Blue
        </button>{" "}
        <button className="btn-primary" onClick={() => changeBgColor("red")}>
          Red
        </button>{" "}
        <button className="btn-primary" onClick={() => changeBgColor("green")}>
          Green
        </button>{" "}
        <button className="btn-primary" onClick={() => changeBgColor("purple")}>
          Purple
        </button>{" "}
        <button className="btn-primary" onClick={() => changeBgColor("black")}>
          Black
        </button>{" "}
        <button className="btn-primary" onClick={changeRandomColor}>
          Random
        </button>{" "}
      </div>{" "}
    </>
  );
}

export default App;
