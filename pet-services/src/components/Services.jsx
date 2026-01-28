const services = [
  {
    icon: '🛁',
    title: 'Pet Grooming',
    description: 'Professional grooming services including bathing, haircuts, nail trimming, and ear cleaning.',
    price: 'From $35',
  },
  {
    icon: '🏠',
    title: 'Pet Boarding',
    description: 'Safe and comfortable overnight stays with 24/7 supervision and plenty of playtime.',
    price: 'From $45/night',
  },
  {
    icon: '🚶',
    title: 'Dog Walking',
    description: 'Daily walks tailored to your dog\'s energy level and exercise needs.',
    price: 'From $20',
  },
  {
    icon: '🏥',
    title: 'Vet Visits',
    description: 'We\'ll take your pet to scheduled vet appointments when you can\'t make it.',
    price: 'From $30',
  },
  {
    icon: '🎾',
    title: 'Pet Training',
    description: 'Professional training sessions for basic commands, behavior correction, and socialization.',
    price: 'From $50',
  },
  {
    icon: '🏡',
    title: 'Pet Sitting',
    description: 'In-home pet sitting services so your pet can stay comfortable in their own environment.',
    price: 'From $40',
  },
]

function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive pet care solutions designed to keep your furry friends healthy, happy, and well-groomed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300 group"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-indigo-600 font-semibold">{service.price}</span>
                <button className="text-indigo-600 hover:text-indigo-700 font-medium group-hover:underline">
                  Book Now →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
