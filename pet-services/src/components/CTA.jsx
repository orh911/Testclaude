function CTA() {
  return (
    <section id="contact" className="py-20 bg-indigo-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to Give Your Pet the Best Care?
        </h2>
        <p className="text-indigo-100 text-lg mb-8 max-w-2xl mx-auto">
          Book your first appointment today and get 20% off! Your furry friend deserves the royal treatment.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-indigo-600 px-8 py-3 rounded-full text-lg font-semibold hover:bg-indigo-50 transition shadow-lg">
            Book Now - 20% Off
          </button>
          <button className="border-2 border-white text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-indigo-700 transition">
            Call Us: (555) 123-4567
          </button>
        </div>
      </div>
    </section>
  )
}

export default CTA
