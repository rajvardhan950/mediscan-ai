import React from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../assets/heroImage.png';

const steps = [
  { title: 'Upload a photo', text: 'Add a clear picture of the affected skin area.' },
  { title: 'Describe it', text: 'Tell us what you feel, like itching, pain or swelling.' },
  { title: 'Read your report', text: 'Get it in English or Hinglish and download it as a PDF.' },
];

const HomeHero = () => {
  return (
    <section className="px-6 py-16">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
          Worried about a <span className="text-indigo-600">skin problem?</span>
        </h1>
        <p className="mt-5 text-lg text-gray-600">
          Share a photo and your symptoms. MediScan suggests what it could be and when to see a doctor.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/symptom-check" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-7 py-3 rounded-full">
            Check Symptoms
          </Link>
          <Link to="/about" className="border border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-semibold px-7 py-3 rounded-full">
            How it works
          </Link>
        </div>
      </div>

      <img
        src={heroImage}
        alt="Person checking symptoms on a laptop"
        className="w-72 md:w-96 mx-auto mt-10 rounded-2xl shadow-lg"
      />

      <div className="max-w-5xl mx-auto mt-16 grid gap-6 md:grid-cols-3">
        {steps.map((step, i) => (
          <div key={step.title} className="bg-indigo-50 rounded-2xl p-6">
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-indigo-600 text-white font-bold">
              {i + 1}
            </span>
            <h3 className="mt-4 text-lg font-semibold text-gray-900">{step.title}</h3>
            <p className="mt-2 text-gray-600">{step.text}</p>
          </div>
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-red-500">
        This is an assistant tool. Always consult a doctor for serious conditions.
      </p>
    </section>
  );
};

export default HomeHero;