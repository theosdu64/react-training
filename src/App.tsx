// import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./components/navComponent/Home";
import User from "./components/navComponent/User";
import UserDetail from "./components/navComponent/UserDetail";
import Navbar from "./components/navComponent/Navbar";
// import AuthProvider from "./components/useContextAuth/components/AuthProvider";
// import LoginForm from "./components/useContextAuth/userComponent/LoginForm";
// import UserProfil from "./components/useContextAuth/userComponent/UserProfil";
// import Count from "./components/Count";
// import ToDoList from "./components/ToDoList";
// import { ThemeContext } from "./components/useContext/ThemeContent";
// import { FinalTest } from './components/useEffect/finalTest'
// import { Timer } from './components/useEffect/Timer'
// import UserCard from "./components/UserCard";
// import { TestRef } from './components/useRef/TestRef'
// import { Stopwatch } from './components/useRef/Timerref'
// import type { User } from "./types/User";
// import ThemeButton from "./components/useContext/components/ThemeButton";

export function App() {

  return (
    <div>
    <BrowserRouter>
    <Navbar />
     <Routes>
      <Route path="/" element={<Home />} ></Route>
      <Route path="/users" element={<User />} ></Route>
      <Route path="/users/:id" element={<UserDetail />} ></Route>
     </Routes>
    </BrowserRouter>
    </div>
  )

}
  
  // UseState,UseEffect,UseRef,UseContext
  // const users: User[] = [
  //   { name: "Alice", age: 30, isOnline: true },
  //   { name: "Bob", age: 25, isOnline: false },
  //   { name: "Charlie", age: 35, isOnline: true },
  // ];
  // const [theme, setTheme] = useState<"light" | "dark">("light");

  // const toggleTheme = () => {
  //   setTheme((prev) => (prev === "light" ? "dark" : "light"));
  // };

  // useEffect(() => {
  //   console.log("theme from main", theme);
  // }, [theme]);
  // return (

  //   // UseState,UseEffect,UseRef,UseContext
  //   // <AuthProvider>
  //   //   <div>
  //   //     <LoginForm />
  //   //     <hr />
  //   //     <UserProfil />
  //       {/* <div>
  //         <ThemeButton />
  //       </div>

  //       <div>
  //         {users.map((user, index) => (
  //           <UserCard
  //             key={index}
  //             name={user.name}
  //             age={user.age}
  //             isOnline={user.isOnline}
  //           />
  //         ))}
  //       </div>
  //       <div>
  //         <Count />
  //       </div>
  //       <hr />
  //       <div>
  //         <ToDoList />
  //       </div> */}
  //       {/* <Timer /> */}
  //       {/* <FinalTest /> */}
  //       {/* <TestRef /> */}
  //       <hr />
  //       {/* <Stopwatch/> */}
  //     {/* </div>
  //   </AuthProvider> */}
  // );


