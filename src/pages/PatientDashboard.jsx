export default function PatientDashboard() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-start px-10 py-8 
                    bg-gradient-to-br from-[#0A1A2F] via-[#0F2A45] to-[#113A57] text-white"> {/* New clean background */}

      {/* Heading */}
      <h1 className="text-4xl font-bold tracking-tight mb-10">
        Welcome to Your Dashboard 🧑‍⚕️
      </h1>

      {/* Health Stat Cards (same as your code, just stylized slightly) */}
      <div className="grid grid-cols-3 gap-10 mt-2">

        <div className="bg-white/15 backdrop-blur-xl p-6 shadow-lg rounded-xl border border-white/10">
          <h2 className="text-sm opacity-80">Heart Rate</h2>
          <p className="text-3xl font-bold mt-1 text-[#00E6A1]">78 bpm</p>
        </div>

        <div className="bg-white/15 backdrop-blur-xl p-6 shadow-lg rounded-xl border border-white/10">
          <h2 className="text-sm opacity-80">Blood Pressure</h2>
          <p className="text-3xl font-bold mt-1 text-[#4EC9FF]">120/80</p>
        </div>

        <div className="bg-white/15 backdrop-blur-xl p-6 shadow-lg rounded-xl border border-white/10">
          <h2 className="text-sm opacity-80">Daily Steps</h2>
          <p className="text-3xl font-bold mt-1 text-[#FFD35A]">5230 steps</p>
        </div>

      </div>

    </div>
  );
}




// export default function PatientDashboard() {
//   return (
//     <div className="relative">

//       {/* Heading */}
//       <h1 className="text-4xl font-bold text-black tracking-tight mb-4 mt-2">
//         Welcome to Your Dashboard 🧑‍⚕️
//       </h1>

//       {/* Health Stat Cards - moved slightly DOWN */}
//       <div className="grid grid-cols-3 gap-8 mt-4">

//         <div className="bg-[#0b2447] text-white p-6 shadow-xl rounded-xl border border-white/10">
//           <h2 className="text-sm opacity-80">Heart Rate</h2>
//           <p className="text-3xl font-bold mt-1">78 bpm</p>
//         </div>

//         <div className="bg-[#0b2447] text-white p-6 shadow-xl rounded-xl border border-white/10">
//           <h2 className="text-sm opacity-80">Blood Pressure</h2>
//           <p className="text-3xl font-bold mt-1">120/80</p>
//         </div>

//         <div className="bg-[#0b2447] text-white p-6 shadow-xl rounded-xl border border-white/10">
//           <h2 className="text-sm opacity-80">Daily Steps</h2>
//           <p className="text-3xl font-bold mt-1">5230 steps</p>
//         </div>

//       </div>

//     </div>
//   );
// }
