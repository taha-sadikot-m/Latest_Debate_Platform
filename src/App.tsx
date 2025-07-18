import React from 'react';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const queryClient = new QueryClient();

// Simple components using React.createElement to avoid JSX issues
const LoadingSpinner = () => {
  return React.createElement('div', {
    className: 'min-h-screen bg-gray-50 flex items-center justify-center'
  }, [
    React.createElement('div', {
      key: 'container',
      className: 'text-center'
    }, [
      React.createElement('div', {
        key: 'spinner',
        className: 'animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4'
      }),
      React.createElement('p', {
        key: 'text',
        className: 'text-gray-600'
      }, 'Loading...')
    ])
  ]);
};

const Index = () => {
  return React.createElement('div', {
    className: 'min-h-screen bg-gradient-to-br from-indigo-900 via-indigo-800 to-indigo-900 text-white'
  }, [
    React.createElement('div', {
      key: 'content',
      className: 'container mx-auto px-6 py-12'
    }, [
      React.createElement('div', {
        key: 'hero',
        className: 'text-center mb-12'
      }, [
        React.createElement('h1', {
          key: 'title',
          className: 'text-5xl font-bold mb-6 bg-gradient-to-r from-white to-indigo-200 bg-clip-text text-transparent'
        }, 'Welcome to Debate Arena'),
        React.createElement('p', {
          key: 'subtitle',
          className: 'text-xl text-indigo-200 max-w-2xl mx-auto'
        }, 'Master the art of debate with AI-powered practice sessions')
      ])
    ])
  ]);
};

const Login = () => {
  return React.createElement('div', {
    className: 'min-h-screen bg-white flex items-center justify-center'
  }, [
    React.createElement('div', {
      key: 'login-card',
      className: 'max-w-md w-full space-y-8 p-8'
    }, [
      React.createElement('h2', {
        key: 'title',
        className: 'text-3xl font-bold text-gray-900 text-center'
      }, 'Sign In'),
      React.createElement('p', {
        key: 'description',
        className: 'text-gray-600 text-center'
      }, 'Welcome back to Debate Arena')
    ])
  ]);
};

const NotFound = () => {
  return React.createElement('div', {
    className: 'min-h-screen bg-white flex items-center justify-center'
  }, [
    React.createElement('div', {
      key: 'content',
      className: 'text-center'
    }, [
      React.createElement('h1', {
        key: 'title',
        className: 'text-6xl font-bold text-gray-900'
      }, '404'),
      React.createElement('p', {
        key: 'message',
        className: 'text-xl text-gray-600 mt-4'
      }, 'Page not found')
    ])
  ]);
};

const STT = () => {
  return React.createElement('div', {
    className: 'min-h-screen p-6 bg-white text-black'
  }, [
    React.createElement('h1', {
      key: 'title',
      className: 'text-2xl font-bold mb-4'
    }, 'Live Conversation'),
    React.createElement('p', {
      key: 'placeholder',
      className: 'text-gray-600'
    }, 'Voice chat functionality will be implemented here.')
  ]);
};

const App = () => {
  return React.createElement(QueryClientProvider, {
    client: queryClient
  }, [
    React.createElement(BrowserRouter, {
      key: 'router'
    }, [
      React.createElement(Routes, {
        key: 'routes'
      }, [
        React.createElement(Route, {
          key: 'index',
          path: "/",
          element: React.createElement(Index)
        }),
        React.createElement(Route, {
          key: 'login',
          path: "/login",
          element: React.createElement(Login)
        }),
        React.createElement(Route, {
          key: 'stt',
          path: "/stt",
          element: React.createElement(STT)
        }),
        React.createElement(Route, {
          key: 'notfound',
          path: "*",
          element: React.createElement(NotFound)
        })
      ])
    ])
  ]);
};

export default App;