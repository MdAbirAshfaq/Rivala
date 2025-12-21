import { Award, DollarSign, LucideTrophy, TrendingUp, Trophy } from 'lucide-react';
import React from 'react';

const Celebrate = () => {

    const stats = {
    totalWinners: 1240,
    totalPrizes: "$250,000",
    activeContests: 89
  };
    return (
        <div>
            <div className="text-center mb-12">
            <LucideTrophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-4xl font-bold text-gray-800 mb-4">🎉 Celebrate Our Winners!</h2>
            <p className="text-xl text-gray-600">Be the next champion and win amazing prizes</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-xl p-8 text-center shadow-lg">
              <Award className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <p className="text-4xl font-bold text-gray-800 mb-2">{stats.totalWinners}+</p>
              <p className="text-gray-600 font-semibold">Total Winners</p>
            </div>
            <div className="bg-white rounded-xl p-8 text-center shadow-lg">
              <DollarSign className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <p className="text-4xl font-bold text-gray-800 mb-2">{stats.totalPrizes}</p>
              <p className="text-gray-600 font-semibold">Prizes Distributed</p>
            </div>
            <div className="bg-white rounded-xl p-8 text-center shadow-lg">
              <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <p className="text-4xl font-bold text-gray-800 mb-2">{stats.activeContests}+</p>
              <p className="text-gray-600 font-semibold">Active Contests</p>
            </div>
          </div>
        </div>
    );
};

export default Celebrate;