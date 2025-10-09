export const LandingPage = () => {
    return (
        <div className="w-full bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <img className="h-8 w-auto" src="/logo.svg" alt="Logo" />
                    </div>

                    {/* Navigation */}
                    <nav className="hidden md:flex space-x-8">
                        <a href="#about" className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                            About
                        </a>
                        <a href="#service" className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                            Service
                        </a>
                        <a href="#portfolio" className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                            Portfolio
                        </a>
                        <a href="#testimonial" className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                            Testimonial
                        </a>
                    </nav>

                    {/* Search Bar */}
                    <div className="flex-shrink-0">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-64 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}