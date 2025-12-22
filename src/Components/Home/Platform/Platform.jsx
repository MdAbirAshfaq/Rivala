import { Target, Trophy, Zap } from 'lucide-react';
import React from 'react';

const Platform = () => {
    return (
        <div>
            <section className="max-w-6xl mx-auto py-16 px-4">
            <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose Our Platform?</h2>
          <p className="text-xl text-gray-600">The best place to showcase your talent and win big</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition duration-300">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Easy to Join</h3>
            <p className="text-gray-600">Simple registration process and user-friendly interface makes it easy to participate in any contest</p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition duration-300">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Fair Competition</h3>
            <p className="text-gray-600">Transparent judging process and equal opportunities for all participants to showcase their skills</p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition duration-300">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Guaranteed Prizes</h3>
            <p className="text-gray-600">Secure payment system ensures all winners receive their prizes promptly and safely</p>
          </div>
        </div>
      </section>
        </div>
    );
};

export default Platform;



