import React from 'react';
import { popularContests } from '../../../../public/popularContest';
import { DollarSign, Users } from 'lucide-react';
import { Link } from 'react-router';

const Contest = () => {

  const handleDetailsClick = (contestId) => {
    const isLoggedIn = false
    if (isLoggedIn) {
      console.log("Go to contest details:", contestId)
      // `contest/${contestId}`;
    } else {
      console.log("User not logged in, redirect to login");
    }
  };

  return (
    <div>
      <section className="max-w-7xl mx-auto py-16 px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">🔥 Popular Contests</h2>
          <p className="text-xl text-gray-600">Join these trending competitions with most participants</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularContests.slice(0, 6).map((contest) => (
            <div 
              key={contest.id} 
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 transform hover:-translate-y-2">
              <div className="relative h-48 overflow-hidden">
                <img src={contest.image} alt={contest.name}className="w-full h-full object-cover"/>
                <div className="absolute top-4 left-4 bg-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold">{contest.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{contest.name}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{contest.description}</p>
                <div className="flex items-center justify-between mb-4 text-sm">
                  <div className="flex items-center gap-2 text-blue-600"><Users size={18} />
                    <span className="font-semibold">{contest.participants} Participants</span>
                  </div>
                  <div className="flex items-center gap-2 text-green-600"><DollarSign size={18} />
                    <span className="font-bold">{contest.prize}</span>
                  </div>
                </div>
                <button onClick={() => handleDetailsClick(contest.id)} className="w-full bg-linear-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition duration-300">View Details →</button>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/all-contests"><button onClick={() => console.log("Navigate to /all-contests")}className="bg-purple-600 hover:bg-purple-700 text-white px-10 py-4 rounded-full text-lg font-semibold transition duration-300 shadow-lg">Show All Contests →</button></Link>
        </div>
      </section>
    </div>
  );
};

export default Contest;




