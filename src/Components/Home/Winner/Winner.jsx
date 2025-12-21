import React from 'react';

const Winner = () => {
  const recentWinners = [
    { name: "Lapu Johnson", contest: "Photography Masters", prize: "$1500", avatar: "https://i.ibb.co/5W2bW6fD/66b36001850221723031553.jpg" },
    { name: "Mike Chen", contest: "Code Sprint 2024", prize: "$2000", avatar: "https://i.ibb.co/6cjgPN26/66b36026266b11723031590.jpg" },
    { name: "Jack Wilson", contest: "Creative Writing", prize: "$800", avatar: "https://i.ibb.co/4R9s2NqM/66b360153cd631723031573.jpg" }
  ];

  return (
    <div className="bg-white rounded-2xl p-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Recent Winners</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-linear-to-br from-purple-50 to-blue-50 rounded-xl p-6 text-center hover:shadow-xl transition duration-300">
          <img
            src={recentWinners[0].avatar}
            alt={recentWinners[0].name}
            className="w-20 h-20 mx-auto rounded-full mb-3 object-cover"
          />
          <h4 className="font-bold text-gray-800 text-lg mb-1">{recentWinners[0].name}</h4>
          <p className="text-sm text-gray-600 mb-2">{recentWinners[0].contest}</p>
          <p className="text-2xl font-bold text-green-600">{recentWinners[0].prize}</p>
        </div>
        <div className="bg-linear-to-br from-purple-50 to-blue-50 rounded-xl p-6 text-center hover:shadow-xl transition duration-300">
          <img
            src={recentWinners[1].avatar}
            alt={recentWinners[1].name}
            className="w-20 h-20 mx-auto rounded-full mb-3 object-cover"
          />
          <h4 className="font-bold text-gray-800 text-lg mb-1">{recentWinners[1].name}</h4>
          <p className="text-sm text-gray-600 mb-2">{recentWinners[1].contest}</p>
          <p className="text-2xl font-bold text-green-600">{recentWinners[1].prize}</p>
        </div>
        <div className="bg-linear-to-br from-purple-50 to-blue-50 rounded-xl p-6 text-center hover:shadow-xl transition duration-300">
          <img
            src={recentWinners[2].avatar}
            alt={recentWinners[2].name}
            className="w-20 h-20 mx-auto rounded-full mb-3 object-cover"
          />
          <h4 className="font-bold text-gray-800 text-lg mb-1">{recentWinners[2].name}</h4>
          <p className="text-sm text-gray-600 mb-2">{recentWinners[2].contest}</p>
          <p className="text-2xl font-bold text-green-600">{recentWinners[2].prize}</p>
        </div>
      </div>
    </div>
  );
};

export default Winner;
