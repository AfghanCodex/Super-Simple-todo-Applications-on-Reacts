import React from "react";
import ReactDom from "react-dom/client";
import "./challenge.css";

function App() {
  return (
    <div className="container">
      <Image />
      <Description />

      <div className="skills">
        <Skills skill="JS" color="yellow" />
        <Skills skill="React" color="teal" />
        <Skills skill="PHP" color="salmon" />
        <Skills skill="Mysql" color="aqua" />
        <Skills skill="Mysql" color="aqua" />
        <Skills skill="Mysql" color="aqua" />
        <Skills skill="Mysql" color="aqua" />
        <Skills skill="Mysql" color="aqua" />
        <Skills skill="Mysql" color="aqua" />
      </div>
    </div>
  );
}

function Image() {
  return <img src="./test.jpg" alt="Ahsan" className="image" />;
}
function Description() {
  return (
    <div className="descriptions">
      <h3 className="name">Ahsan ullah Afghan</h3>

      <p className="info">
        Hello iam Ahasn ullah Afghan iam From Helmand Provence iam a web
        developer and a software Engineer i can make diffrents kinds of System
        and software for the diffrent company and organizatiosn
      </p>
    </div>
  );
}
function Skills(skill) {
  console.log({ skill });
  const style = { backgroundColor: skill.color };
  return (
    <div className="skills">
      <div className="js" style={style}>
        {skill.skill}
      </div>
    </div>
  );
}

export default App;
