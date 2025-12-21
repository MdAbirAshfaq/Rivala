import React from 'react';
import Platform from '../Platform/Platform';
import Celebrate from '../Celebrate/Celebrate';
import Winner from '../Winner/Winner';

const Home = () => {
    return (
        <div className='w-11/12 m-auto' >
            <Celebrate></Celebrate>
            <Winner></Winner>
            <Platform></Platform>
        </div>
    );
};

export default Home;