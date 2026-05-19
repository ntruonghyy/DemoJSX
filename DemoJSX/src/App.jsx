import { useState } from "react";
import "./App.css";
import avatar from "./assets/hero.png";
let today = new Date().toDateString();
let time = new Date().toLocaleTimeString();
function Header() {
  const name = "Huy";
  const friends = ["Alice", "Bob", "Charlie"];
  const isFriend = false;
  const person = {
    name: "BUB",
    age: 30,
    city: "New York",
  };
  return (
    <>
      <h1>Welcome to My App</h1>
      <p>This is a simple React app.</p>
      <p>
        My name is <strong>{name}</strong>
      </p>
      <p>My friends are: {friends.join(", ")}</p>
      <p>
        Current date and time: {today} {time}
      </p>
      {/* su dung expression */}
      <p>2 + 3 = {2 + 3}</p>
      {/* nhung khong su dung statement */}
      <p>{isFriend ? "You are a friend!" : "Sorry buddy!"}</p>
      <p>
        {person.name} is {person.age} years old and lives in {person.city}.
      </p>
    </>
  );
}

function Exercise2() {
  const isOnline = true;
  const name = "Huy";
  const age = 21;
  const major = "Software Engineering";
  const hobbies = ["Reading", "Gaming", "Coding"];
  const titles = ["My first App", "Welcome React", "This is my JSX"];
  const randomTitle = titles[Math.floor(Math.random() * titles.length)];
  const [isFollow, setIsFollow] = useState(false);
  return (
    <>
      <h1>{randomTitle}</h1>
      <p>My name is: {name}</p>
      <p>I'm {age} years old</p>
      <p>My major is: {major}</p>
      <p>{isOnline ? "Online" : "Offline"}</p>
      <ul>
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
      <img src={avatar} alt="Avatar" width="150" />
      <button onClick={() => setIsFollow(!isFollow)}>
        {isFollow ? "Following" : "Follow"}
      </button>
    </>
  );
}

function App() {
  return (
    <>
      <Header />
      <Exercise2 />
    </>
  );
}

export default App;