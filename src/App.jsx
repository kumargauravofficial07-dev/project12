import React from 'react'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

     
      <div className="bg-white p-6 rounded-lg shadow-lg w-80 mx-auto mb-8">
        <h1 className="text-xl font-bold text-blue-700 text-center">
          KL University
        </h1>

        <p className="text-center text-gray-600 mt-2">
          Student Profile
        </p>

        <div className="mt-4 space-y-2">
          <p><span className="font-semibold">Name:</span> Kumar Gaurav</p>
          <p><span className="font-semibold">Reg No:</span> 2500031798</p>
          <p><span className="font-semibold">Department:</span> CSE</p>
          <p><span className="font-semibold">Year:</span> 1 Yr 2 Sem</p>
        </div>
      </div>

     
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div className="bg-red-500 text-white p-4 rounded-lg shadow-md">
          <h2 className="font-semibold">FEDFUI</h2>
          <p className="text-2xl font-bold">56%</p>
        </div>

        <div className="bg-yellow-400 text-white p-4 rounded-lg shadow-md">
          <h2 className="font-semibold">DDCA</h2>
          <p className="text-2xl font-bold">58%</p>
        </div>

        <div className="bg-red-500 text-white p-4 rounded-lg shadow-md">
          <h2 className="font-semibold">Maths</h2>
          <p className="text-2xl font-bold">59%</p>
        </div>

        <div className="bg-yellow-400 text-white p-4 rounded-lg shadow-md">
          <h2 className="font-semibold">English</h2>
          <p className="text-2xl font-bold">60%</p>
        </div>

        <div className="bg-yellow-400 text-white p-4 rounded-lg shadow-md">
          <h2 className="font-semibold">DSA</h2>
          <p className="text-2xl font-bold">61%</p>
        </div>

      </div>

    </div>
  )
}