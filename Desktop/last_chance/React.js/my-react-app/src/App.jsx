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

      <Pizza
        name="Pizza Prosciutto"
        ingredients="Tomato, mozarella, ham, aragula, and burrata cheese"
        photoName="../pizzas/spinaci.jpg"
        price="10"
      />

      <Pizza
        name="Pizza Salamino"
        ingredients="Tomato, mozarella, and pepperoni"
        photoName="../pizzas/salamino.jpg"
        price="15"
      />
    </main>
  );
}

function Pizza(Props) {
  console.log(Props);
  return (
    <div className="pizza">
      <img src={Props.photoName} alt={Props.name} />

      <div>
        <h3>{Props.name}</h3>
        <p>{Props.ingredients}</p>
        <p>{Props.price}</p>
      </div>
    </div>
  );
}

function Footer() {
  const Now = new Date();
  const Year = Now.getFullYear();
  const Months = Now.getMonth();
  const Day = Now.getDate();

  return (
    <footer className="footer">
      {Year}/{Months}/{Day} We Are Currently Open
    </footer>
  );
}

export default App;
