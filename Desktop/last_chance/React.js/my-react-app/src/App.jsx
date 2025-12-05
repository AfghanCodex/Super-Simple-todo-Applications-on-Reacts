import React from "react";
import ReactDom from "react-dom/client";
import "./index.css";

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <div className="header">
      <h1>Fast Food Pizza Com</h1>
    </div>
  );
}

function Menu() {
  return (
    <main className="menu">
      <h2>Our Services</h2>

      <ul className="pizzas">
        {pizzaData.map((pro) => (
          <Pizza proObj={pro} key={pro.name} />
        ))}
      </ul>
    </main>
  );
}

function Pizza(Props) {
  return (
    <div className="pizza">
      <img src={Props.proObj.photoName} alt={Props.proObj.name} />

      <li>
        <h3>{Props.proObj.name}</h3>
        <p>{Props.proObj.ingredients}</p>
        <p>{Props.proObj.price}</p>
      </li>
    </div>
  );
}

function Footer() {
  const Now = new Date();
  let hour = Now.getHours();
  const OpanTime = 7;
  const closingTime = 20;
  let ZeroBasedFormat = 0;
  const correctFormat = hour > 12 ? (ZeroBasedFormat = hour - 12) : hour;
  const isOpan = correctFormat >= OpanTime && correctFormat <= closingTime;

  if (!isOpan) return <p className="footer">"We Are Currently closed 😢"</p>;

  return (
    <footer className="footer">We Are Opan Currently :{isOpan && hour} </footer>
  );
}

export default App;
