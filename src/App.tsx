
import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const queryClient = new QueryClient();

// Simple temporary component to test basic functionality
const Index = () => {
  return React.createElement("div", { 
    style: { 
      padding: "2rem", 
      textAlign: "center",
      fontFamily: "system-ui, sans-serif"
    } 
  }, [
    React.createElement("h1", { key: "title" }, "Debate Arena"),
    React.createElement("p", { key: "subtitle" }, "TypeScript configuration issue detected"),
    React.createElement("p", { key: "message" }, "Project needs proper React/Vite TypeScript configuration")
  ]);
};

const Login = () => {
  return React.createElement("div", { 
    style: { padding: "2rem", textAlign: "center" } 
  }, "Login Page");
};

const STT = () => {
  return React.createElement("div", { 
    style: { padding: "2rem", textAlign: "center" } 
  }, "Speech-to-Text Page");
};

const NotFound = () => {
  return React.createElement("div", { 
    style: { padding: "2rem", textAlign: "center" } 
  }, "404 - Page Not Found");
};

const App = () => {
  return React.createElement(QueryClientProvider, { client: queryClient }, 
    React.createElement(BrowserRouter, null,
      React.createElement(Routes, null, [
        React.createElement(Route, { key: "index", path: "/", element: React.createElement(Index) }),
        React.createElement(Route, { key: "login", path: "/login", element: React.createElement(Login) }),
        React.createElement(Route, { key: "stt", path: "/stt", element: React.createElement(STT) }),
        React.createElement(Route, { key: "404", path: "*", element: React.createElement(NotFound) })
      ])
    )
  );
};

export default App;
