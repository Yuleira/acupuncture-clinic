import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="text-center">
      <div className="bg-white bg-opacity-70 rounded-2xl shadow-xl p-12 mt-8 backdrop-blur-md">
        <h1 className="text-5xl font-bold text-purple-800 mb-4">
          Welcome to the Acupuncture Clinic
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Your journey to wellness and balance starts here.
        </p>
        <Link 
          to="/booking" 
          className="bg-purple-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-purple-700 transition-transform transform hover:scale-105 shadow-lg"
        >
          Book an Appointment Now
        </Link>
      </div>

      <div className="mt-16 grid md:grid-cols-3 gap-8 text-left">
        <div className="bg-white bg-opacity-70 rounded-2xl shadow-lg p-6 backdrop-blur-sm">
          <h3 className="text-2xl font-semibold text-purple-700 mb-3">Expert Practitioners</h3>
          <p className="text-gray-600">Our certified and experienced practitioners are dedicated to providing the highest quality care.</p>
        </div>
        <div className="bg-white bg-opacity-70 rounded-2xl shadow-lg p-6 backdrop-blur-sm">
          <h3 className="text-2xl font-semibold text-purple-700 mb-3">Holistic Approach</h3>
          <p className="text-gray-600">We believe in treating the whole person, not just the symptoms, to promote long-term health.</p>
        </div>
        <div className="bg-white bg-opacity-70 rounded-2xl shadow-lg p-6 backdrop-blur-sm">
          <h3 className="text-2xl font-semibold text-purple-700 mb-3">Personalized Treatments</h3>
          <p className="text-gray-600">Every treatment plan is tailored to your unique needs and health goals.</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
