import React, { useEffect } from 'react';
import { Zap, Trophy, Target, Shield, Clock, Users, Award, Star } from 'lucide-react';
import { useNavigate } from 'react-router';

const Section = () => {
      const navigate = useNavigate()

  useEffect(() => {
    const isLoggedIn = false

    if (!isLoggedIn) {
      navigate('/login');
    }
  }, [navigate]);
  return (
    <div>
      <section className="max-w-7xl mx-auto py-16 px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose Our Platform?</h2>
          <p className="text-xl text-gray-600"> The best place to showcase your talent and win amazing prizes</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition duration-300 transform hover:-translate-y-2">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Easy to Join</h3>
            <p className="text-gray-600">Simple registration process and user-friendly interface makes it easy to participate in any contest within minutes</p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition duration-300 transform hover:-translate-y-2">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Fair Competition</h3>
            <p className="text-gray-600">Transparent judging process and equal opportunities for all participants to showcase their skills and creativity</p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition duration-300 transform hover:-translate-y-2">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Guaranteed Prizes</h3>
            <p className="text-gray-600">Secure payment system ensures all winners receive their prizes promptly and safely without any hassle</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 text-center">
            <Shield className="w-10 h-10 text-purple-600 mx-auto mb-3" />
            <h4 className="font-bold text-gray-800 mb-2">Secure Platform</h4>
            <p className="text-sm text-gray-600">
              Your data and payments are protected with enterprise-grade security
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 text-center">
            <Clock className="w-10 h-10 text-blue-600 mx-auto mb-3" />
            <h4 className="font-bold text-gray-800 mb-2">24/7 Support</h4>
            <p className="text-sm text-gray-600">
              Our team is always ready to help you with any questions or issues
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 text-center">
            <Users className="w-10 h-10 text-green-600 mx-auto mb-3" />
            <h4 className="font-bold text-gray-800 mb-2">Active Community</h4>
            <p className="text-sm text-gray-600">
              Join thousands of creative minds competing and networking globally
            </p>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-6 text-center">
            <Award className="w-10 h-10 text-orange-600 mx-auto mb-3" />
            <h4 className="font-bold text-gray-800 mb-2">Multiple Categories</h4>
            <p className="text-sm text-gray-600">
              From gaming to design, find contests that match your unique talents
            </p>
          </div>
        </div>
      </section>
      <section className="bg-gradient-to-br from-purple-50 to-blue-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Get started in 4 simple steps
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="relative">
              <div className="bg-white rounded-xl p-6 shadow-lg text-center h-full">
                <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  1
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">Create Account</h3>
                <p className="text-gray-600 text-sm">
                  Sign up with your email and create your profile in seconds
                </p>
              </div>
              <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                <div className="text-purple-300 text-3xl">→</div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-xl p-6 shadow-lg text-center h-full">
                <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  2
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">Browse Contests</h3>
                <p className="text-gray-600 text-sm">
                  Explore various contests and find the perfect match for your skills
                </p>
              </div>
              <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                <div className="text-blue-300 text-3xl">→</div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-xl p-6 shadow-lg text-center h-full">
                <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  3
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">Participate & Submit</h3>
                <p className="text-gray-600 text-sm">
                  Register for contests and submit your creative work before deadline
                </p>
              </div>
              <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                <div className="text-green-300 text-3xl">→</div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center h-full">
              <div className="bg-orange-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-3">Win Prizes</h3>
              <p className="text-gray-600 text-sm">
                Get your work judged and win amazing prizes and recognition
              </p>
            </div>
          </div>
          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-10 py-4 rounded-full text-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition duration-300 shadow-lg">
              Get Started Today →
            </button>
          </div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto py-16 px-4">
        <div className="text-center mb-12">
          <Star className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            What Our Users Say
          </h2>
          <p className="text-xl text-gray-600">
            Hear from our amazing community members
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center mb-4">
              <div className="text-3xl mr-3">👨‍💻</div>
              <div>
                <h4 className="font-bold text-gray-800">John Smith</h4>
                <p className="text-sm text-gray-600">Web Developer</p>
              </div>
            </div>
            <div className="flex text-yellow-500 mb-3">
              ⭐⭐⭐⭐⭐
            </div>
            <p className="text-gray-600 italic">
              "This platform helped me showcase my coding skills and win my first hackathon. The process was smooth and transparent!"
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center mb-4">
              <div className="text-3xl mr-3">👩‍🎨</div>
              <div>
                <h4 className="font-bold text-gray-800">Sarah Johnson</h4>
                <p className="text-sm text-gray-600">Graphic Designer</p>
              </div>
            </div>
            <div className="flex text-yellow-500 mb-3">
              ⭐⭐⭐⭐⭐
            </div>
            <p className="text-gray-600 italic">
              "Amazing platform! I've participated in 5 design contests and won 2 of them. Great community and fair judging."
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center mb-4">
              <div className="text-3xl mr-3">👨‍🎮</div>
              <div>
                <h4 className="font-bold text-gray-800">Mike Chen</h4>
                <p className="text-sm text-gray-600">Pro Gamer</p>
              </div>
            </div>
            <div className="flex text-yellow-500 mb-3">
              ⭐⭐⭐⭐⭐
            </div>
            <p className="text-gray-600 italic">
              "Best gaming contest platform! Secure payments, exciting competitions, and prizes delivered on time. Highly recommend!"
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Section;