export default function Contact() {
    return (
        <div className="w-full min-h-screen p-4 sm:p-6 md:p-8 bg-gray-200 rounded-lg shadow-md">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-black">
                Contact <span className="text-red-500">Me!</span>
            </h2>

            <form className="space-y-4 sm:space-y-6 max-w-7xl mx-auto px-0 sm:px-8 md:px-12 lg:px-20">
                {/* Row 1: First Name, Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                        type="text"
                        placeholder="First name"
                        className="border-2 border-red-300 rounded-md px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-red-400 min-h-[44px]"
                    />
                    <input
                        type="text"
                        placeholder="Last name"
                        className="border-2 border-red-300 rounded-md px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-red-400 min-h-[44px]"
                    />
                </div>

                {/* Row 2: Phone Number, Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                        type="tel"
                        placeholder="Phone number"
                        className="border-2 border-red-300 rounded-md px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-red-400 min-h-[44px]"
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        className="border-2 border-red-300 rounded-md px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-red-400 min-h-[44px]"
                    />
                </div>

                {/* Message Textarea */}
                <textarea
                    rows={6}
                    placeholder="Your message..."
                    className="border-2 border-red-300 rounded-md px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base w-full resize-none focus:outline-none focus:ring-2 focus:ring-red-400"
                ></textarea>

                {/* Submit Button */}
                <div className="text-center">
                    <button
                        type="submit"
                        className="bg-red-500 text-white font-semibold text-sm sm:text-base px-6 sm:px-8 py-2.5 sm:py-3 rounded-md hover:bg-red-600 transition min-h-[44px] min-w-[120px] active:scale-95"
                    >
                        Send Message
                    </button>
                </div>
            </form>
        </div>
    );
}
