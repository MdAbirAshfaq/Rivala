import React from 'react';
import Platform from '../Platform/Platform';
import Celebrate from '../Celebrate/Celebrate';

const Home = () => {
    return (
        <div className='w-11/12 m-auto' >
            <Celebrate></Celebrate>
            <Platform></Platform>
        </div>
    );
};

export default Home;