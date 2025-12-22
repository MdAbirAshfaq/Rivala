import React from 'react';
import Platform from '../Platform/Platform';
import Celebrate from '../Celebrate/Celebrate';
import Winner from '../Winner/Winner';
import Contest from '../Contest/Contest';

const Home = () => {
    return (
        <div className='w-11/12 m-auto' >
            <Contest></Contest>
            <Celebrate></Celebrate>
            <Winner></Winner>
            <Platform></Platform>
        </div>
    );
};

export default Home;