import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { popularContests } from '../../../public/popularContest';
import { DollarSign, Users } from 'lucide-react';

const AllContest = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const isLoggedIn = false; 
  
    if (!isLoggedIn) {
 
      navigate('/login');
    }
  }, [navigate]);

  const handleDetailsClick = (contestId) => {
    navigate(`/contest/${contestId}`);
  };

  return (
    <div className='w-10/12 m-auto my-8'>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {popularContests.map((contest) => (
          <div 
            key={contest.id} 
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 transform hover:-translate-y-2">
            <div className="relative h-48 overflow-hidden">
              <img src={contest.image} alt={contest.name} className="w-full h-full object-cover"/>
              <div className="absolute top-4 left-4 bg-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                {contest.category}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">{contest.name}</h3>
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">{contest.description}</p>
              <div className="flex items-center justify-between mb-4 text-sm">
                <div className="flex items-center gap-2 text-blue-600">
                  <Users size={18} />
                  <span className="font-semibold">{contest.participants} Participants</span>
                </div>
                <div className="flex items-center gap-2 text-green-600">
                  <DollarSign size={18} />
                  <span className="font-bold">{contest.prize}</span>
                </div>
              </div>
              <button 
                onClick={() => handleDetailsClick(contest.id)} 
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition duration-300">
                View Details →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllContest;