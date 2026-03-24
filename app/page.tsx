"use client";
const config = {
  businessName : "QuickBiz",
  phone : "+91 62654 88667",
  whatsapp : "https://wa.me/916265488667",
  services : [
    "website Design",
    "SEO Optimization",
    "Marketing",
  ],
  colors : {
    primary : "bg-black",
    text : "text-white",
  },
};

export default function Home() {
  return (
    <main className="font-sans">

      {/* Navbar */}
      <nav className="flex justify-between items-center p-4 shadow-md">
        <h1 className="text-xl font-bold">{config.businessName}</h1>
        <button className="bg-black text-white px-4 py-2 rounded">
          Contact
        </button>
      </nav>

      {/* Hero */}
      <section className="text-center py-20 px-4">
        <h2 className="text-4xl font-bold mb-4">
          Grow Your Business Online
        </h2>
        <p className="mb-6 text-gray-600">
          We help businesses build fast and modern websites.
        </p>
        <button className="bg-black text-white px-6 py-3 rounded">
          Get Started
        </button>
      </section>

      {/* Services */}
      <section className="py-16 px-4 bg-gray-100 text-center">
  <h3 className="text-2xl font-bold mb-8">Our Services</h3>

  <div className="grid md:grid-cols-3 gap-6">
    {config.services.map((service, i) => (
      <div key={i} className="p-6 bg-white shadow rounded">
        {service}
      </div>
    ))}
  </div>
</section>


      {/* About */}
      <section className="py-16 px-4 text-center">
        <h3 className="text-2xl font-bold mb-4">About Us</h3>
        <p className="text-gray-600 max-w-xl mx-auto">
          We are a team of developers helping businesses grow with modern web solutions.
        </p>
      </section>

      {/* Contact */}
      <section className="py-16 px-4 bg-gray-100 text-center">
  <h3 className="text-2xl font-bold mb-4">Contact Us</h3>

  <p className="mb-4">Call us: {config.phone}</p>

  <a
    href={config.whatsapp}
    target="_blank"
    className={`${config.colors.primary} ${config.colors.text} px-6 py-3 rounded inline-block`}
  >
    WhatsApp
  </a>
</section>


      {/* Footer */}
      <footer className="text-center py-6 text-sm text-gray-500">
        © 2026 {config.businessName}. All rights reserved.
      </footer>

    </main>
  );
}
