const testimonials = [
  {
    name: 'Sarah Johnson',
    pet: 'Max (Golden Retriever)',
    image: '👩',
    rating: 5,
    text: 'PetCare has been amazing! Max always comes home happy and well-groomed. The staff truly loves animals and it shows.',
  },
  {
    name: 'Michael Chen',
    pet: 'Luna (Persian Cat)',
    image: '👨',
    rating: 5,
    text: 'I was nervous about leaving Luna for the first time, but the boarding facility is top-notch. She was so relaxed when I picked her up!',
  },
  {
    name: 'Emily Davis',
    pet: 'Buddy (Labrador)',
    image: '👩‍🦰',
    rating: 5,
    text: 'The dog walking service is a lifesaver for my busy schedule. Buddy gets his exercise and I get peace of mind.',
  },
]

function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            What Pet Parents Say
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our happy customers and their beloved pets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-2xl">
                  {testimonial.image}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.pet}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
