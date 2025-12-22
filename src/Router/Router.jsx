import React from 'react';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import App from '../App';
import Roots from '../Roots/Roots';
import Home from '../Components/Home/Home/Home';
import AllContest from '../Pages/AllContest/AllContest';
import Section from '../Pages/Section/Section';
import Login from '../Pages/Login/Login';
import Register from '../Pages/Register/Register';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Roots,
    children:[
        {
            index: true,
            path: "/",
            Component: Home
        },
        {
          path: "/all-contests",
          Component: AllContest
        },
        {
          path: "/section",
          Component: Section
        },
        {
          path: "/login",
          Component: Login
        },
        {
          path: "/register",
          Component: Register
        }
    ]
  },
]);

