import React from 'react';
import Navbar from '../Components/Home/Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Home/Footer/Footer';

const Roots = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Roots;