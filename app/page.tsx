import Link from 'next/link';

export default function Home() 

{
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-24 px-10 text-center bg-gradient-to-b from-green-50 to-white">
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6">
          Protecting Our <span className="text-green-600">Environment</span> <br /> 
          Caring for <span className="text-amber-600">Animals</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
          Join EcoSafe Bharat to raise awareness, access educational resources, and report 
          environmental damage or animal cruelty. Together, we can build a sustainable 
          future for all living beings.
        </p>
        <div className="flex gap-6 justify-center flex-wrap">
          <Link href="/education">
            <button className="bg-green-600 text-white px-10 py-4 rounded-xl font-bold shadow-lg hover:bg-green-700 transition-all">
              Explore Resources
            </button>
          </Link>
          <Link href="/user/report">
            <button className="bg-white border-2 border-red-500 text-red-500 px-10 py-4 rounded-xl font-bold hover:bg-red-50 transition-all">
              Report an Incident
            </button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-5 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800">Our Core Initiatives</h2>
          <div className="w-24 h-1 bg-green-500 mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {/* Tree Plantation */}
          <div className="p-8 bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6 text-green-600 font-bold">01</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Tree Plantation</h3>
            <p className="text-gray-600 leading-relaxed">
              Discover native plant species, learn effective plantation techniques, 
              and contribute to increasing the green cover of our planet.
            </p>
          </div>

          {/* Cow Protection */}
          <div className="p-8 bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-6 text-amber-600 font-bold">02</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Animal Welfare</h3>
            <p className="text-gray-600 leading-relaxed">
              We focus on the protection of cows and stray animals by providing 
              structured resources and connecting users with local shelters.
            </p>
          </div>

          {/* Reporting Mechanism */}
          <div className="p-8 bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6 text-red-600 font-bold">03</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Reporting System</h3>
            <p className="text-gray-600 leading-relaxed">
              A structured platform to report environmental damage or animal cruelty 
              securely, ensuring reports reach the concerned authorities.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-green-700 text-white text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to make a difference?</h2>
        <p className="text-green-100 mb-10 text-lg">Every small action counts towards a bigger change.</p>
        <Link href="/auth/login">
          <button className="bg-white text-green-700 px-12 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all">
            Join Our Community
          </button>
        </Link>
      </section>
    </main>
  );
}
