import React from 'react';
import { CheckCircle2, Droplets, Sun, Wind } from 'lucide-react';

const TreeEducation = () => {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Top Banner */}
      <div className="h-64 bg-emerald-800 relative">
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
          <h1 className="text-4xl font-bold">Tree Plantation Masterclass</h1>
          <nav className="flex mt-4 text-emerald-200 text-sm">
            <span>Education</span> <span className="mx-2">/</span> <span>Tree Plantation</span>
          </nav>
        </div>
      </div>

      <div className="max-w-4xl mx-auto -mt-10 px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          {/* Intro */}
          <section className="prose prose-slate max-w-none">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">How to Plant a Tree Properly</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Many people plant trees, but only 40% of saplings survive the first year. This guide ensures your contribution lasts for decades.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="p-4 bg-blue-50 rounded-xl text-center">
                <Droplets className="mx-auto text-blue-500 mb-2" />
                <h4 className="font-bold">Watering</h4>
                <p className="text-xs text-slate-500">2 Liters daily for first 3 months</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-xl text-center">
                <Sun className="mx-auto text-orange-500 mb-2" />
                <h4 className="font-bold">Sunlight</h4>
                <p className="text-xs text-slate-500">6+ Hours of direct sunlight</p>
              </div>
              <div className="p-4 bg-emerald-50 rounded-xl text-center">
                <Wind className="mx-auto text-emerald-500 mb-2" />
                <h4 className="font-bold">Spacing</h4>
                <p className="text-xs text-slate-500">At least 10ft from buildings</p>
              </div>
            </div>

            <h3 className="text-2xl font-bold mb-4">5 Stages of Planting</h3>
            <div className="space-y-6">
              {[
                { step: "Site Selection", desc: "Choose a spot where the tree has room to grow its canopy and roots." },
                { step: "The Dig", desc: "The hole should be twice as wide as the root ball but no deeper." },
                { step: "Soil Preparation", desc: "Mix local soil with organic compost or cow dung manure." },
                { step: "Planting", desc: "Place the sapling gently, ensuring the root collar is at ground level." },
                { step: "Mulching", desc: "Add a layer of wood chips around the base to retain moisture." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="bg-emerald-600 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{item.step}</h4>
                    <p className="text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Infographic Style Callout */}
            <div className="mt-16 p-8 bg-slate-900 rounded-2xl text-white">
              <h3 className="text-2xl font-bold mb-4 text-emerald-400">Did You Know?</h3>
              <p className="italic text-slate-300">
                "One large tree can provide a day's supply of oxygen for up to four people and absorb 48 pounds of carbon dioxide per year."
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TreeEducation;