import { Search } from 'lucide-react';
import React, { useState } from 'react';

const Banner = () => {

   const [searchCategory, setSearchCategory] = useState('')
   const categories = ['All', 'Gaming', 'Photography', 'Writing', 'Coding', 'Design', 'Videography']

    const handleSearch = () => {
    console.log("Searching for category:", searchCategory);
  };
  return (
    <div>
      <section className="relative bg-linear-to-r from-purple-600 via-blue-600 rounded-2xl my-7 to-indigo-700 text-white py-24 px-4">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Join Creative Contests & Win Amazing Prizes</h1>
          <p className="text-xl md:text-2xl mb-10 text-blue-100">Compete in Gaming, Photography, Writing, Coding & More</p>
          <div className="max-w-2xl mx-auto bg-white rounded-full shadow-2xl p-2 flex flex-col md:flex-row gap-2">
            <select value={searchCategory} onChange={(e) => setSearchCategory(e.target.value)}className="flex-1 px-6 py-4 text-gray-700 rounded-full focus:outline-none text-lg">
              <option value="">Select Contest Type</option>
              {categories.map((cat) => (<option key={cat} value={cat}>{cat}  </option>
              ))}
            </select>
                  <button onClick={handleSearch} className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 transition duration-300">
            <Search size={20} /> Search Contests</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Banner;