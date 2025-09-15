import React from "react";
import Export from "./Export";
// import Library from "./Library";
import Actor from "./Actor";
import Singer from "./Singer";
const App = () => {
  // const time = 30;
  const actors = ["bappa raj", "omar sunny", "salman shah"];
  const singers = [
    { id: 1, name: "dr. mahfuz", age: 67 },
    { id: 2, name: "tahsan", age: 45 },
    { id: 3, name: "shuvro deb", age: 57 },
  ];
  return (
    <div className="mainDiv">
      <h1>Udoy Kumae</h1>
      {singers.map((singer) => (
        <Singer key={singer.id} singer={singer} />
      ))}
      {/* {actors.map((nayok, index) => (
        <Actor key={index} nayok={nayok}></Actor>
      ))} */}
      {/* <Library task="learn react" time="100" isDone={true} />
      <Library task="revise" isDone={false} />
      <Library task="take a shower" isDone={true} time={100} /> */}
      {/* <Export task="Learn react" isDone={true} time={time}></Export>
      <Export task="Learn python" isDone={false}></Export> */}

      {/* <Export learn="react" isDone={true} />
      <Export learn="recap js" isDone={true} />
      <Export learn="shower" isDone={false} /> */}

      {/* <Student /> */}
      {/* <Bonus reson="pujo" bonus="5000" />
      <Player name="tamim" run="5000" />
      <Player name="mushi" run="5000" />
      <Card>
        <h2>Hello World</h2>
        <p>This is inside the Card component.</p>
      </Card> */}
      {/* <Developer name="Udoy" developer="Fontent Developer" />
      <Developer name="sujit" developer="junior developer" /> */}
    </div>
  );
};

function Card({ children }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px" }}>{children}</div>
  );
}
function Student() {
  return (
    <div className="student">
      <h2>Name:</h2>
      <h2>Dept:</h2>
    </div>
  );
}
function Bonus({ reson, bonus }) {
  return (
    <div
      style={{
        border: "3px solid tomato",
        borderRadius: "20px",
        padding: "30px",
        margin: "10px",
        width: "400px",
      }}
    >
      <h1>Bonus For: {reson} </h1>
      <h1>Amount: {bonus} </h1>
    </div>
  );
}
function Player({ name, run }) {
  return (
    <div
      style={{
        border: "3px solid tomato",
        borderRadius: "20px",
        padding: "30px",
        margin: "10px",
        width: "400px",
      }}
    >
      <h1>Name: {name} </h1>
      <h1>run: {run}</h1>
    </div>
  );
}

// const Developer = (props) => {
//   return (
//     <div
//       style={{
//         border: "3px solid tomato",
//         borderRadius: "20px",
//         padding: "30px",
//         margin: "10px",
//       }}
//     >
//       <h3>developer: {props.name}</h3>
//       <p>technology: {props.developer}</p>
//     </div>
//   );
// };

export default App;
