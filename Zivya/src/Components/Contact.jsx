function Contact() {
  return (
    <div className="min-h-screen bg-pink-50 px-6 py-12">

      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-pink-900">
            Get In Touch
          </h1>
          <p className="text-gray-600 mt-3">
            We'd love to hear from you. Let's connect!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-lg p-8">

          {/* Contact Information */}
          <div className="bg-pink-100 rounded-xl p-8">
            <h2 className="text-2xl font-semibold text-pink-900 mb-5">
              Contact Information
            </h2>

            <p className="text-gray-700 mb-6">
              Have questions about our products or orders?
              We're always here to help.
            </p>

            <div className="space-y-5 text-gray-700">
              <p>📍 Location: India</p>
              <p>📧 Email: support@zivya.com</p>
              <p>📞 Phone: +91 9876543210</p>
              <p>🕒 Hours: Mon - Sat, 9 AM - 6 PM</p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Send Us a Message
            </h2>

            <form className="space-y-5">

              <div>
                <label className="block mb-2">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border rounded-lg p-3 outline-none focus:border-pink-500"
                />
              </div>

              <div>
                <label className="block mb-2">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border rounded-lg p-3 outline-none focus:border-pink-500"
                />
              </div>

              <div>
                <label className="block mb-2">Subject</label>
                <input
                  type="text"
                  placeholder="Enter subject"
                  className="w-full border rounded-lg p-3 outline-none focus:border-pink-500"
                />
              </div>

              <div>
                <label className="block mb-2">Message</label>
                <textarea
                  rows="4"
                  placeholder="Write your message..."
                  className="w-full border rounded-lg p-3 outline-none focus:border-pink-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-pink-700 text-white py-3 rounded-lg hover:bg-pink-800 transition"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Contact;