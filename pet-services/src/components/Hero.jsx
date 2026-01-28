function Hero() {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Loving Care for Your
              <span className="text-indigo-600"> Furry Friends</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 max-w-xl">
              Professional pet care services tailored to your pet's unique needs.
              From grooming to boarding, we treat your pets like family.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-indigo-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-indigo-700 transition shadow-lg hover:shadow-xl">
                Book a Service
              </button>
              <button className="border-2 border-indigo-600 text-indigo-600 px-8 py-3 rounded-full text-lg font-semibold hover:bg-indigo-50 transition">
                Learn More
              </button>
            </div>
            <div className="mt-10 flex items-center justify-center lg:justify-start gap-8">
              <div className="text-center">
                <p className="text-3xl font-bold text-indigo-600">500+</p>
                <p className="text-gray-600">Happy Pets</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-indigo-600">50+</p>
                <p className="text-gray-600">Expert Staff</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-indigo-600">10+</p>
                <p className="text-gray-600">Years Experience</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="relative">
              <div className="w-72 h-72 md:w-96 md:h-96 bg-indigo-200 rounded-full absolute -top-4 -left-4 opacity-50"></div>
              <div className="w-72 h-72 md:w-96 md:h-96 bg-purple-200 rounded-full relative flex items-center justify-center">
                <span className="text-8xl">🐕</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
