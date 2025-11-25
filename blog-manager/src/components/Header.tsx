import { useState } from 'react';
import { NavLink } from 'react-router-dom'
import { InputSearchbar } from './pages/forms/InputSearchbar';

export function Header () {

    const [isMenuOpen, setIsMenuOpen] = useState(true)

    const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
    }

    const closeMenu = () => {
        setIsMenuOpen(true)
    }

    return <header>
    <div className="max-w-9/10 mx-auto">
        <nav className="border-gray-200 px-2 mb-10">
            <div className="container mx-auto flex flex-wrap items-center justify-between">
                
                <div className="flex">
                    <span className="self-center text-lg font-semibold whitespace-nowrap">
                        BlogManager
                    </span>
                </div>

                <div className="flex md:order-2">
                    <button
                    onClick={toggleMenu}
                    className="md:hidden text-gray-400 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded-lg inline-flex items-center justify-center"
                    aria-expanded={isMenuOpen}
                    >
                    <span className="sr-only">Open main menu</span>
                    {!isMenuOpen ? (
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path>
                        </svg>
                    ) : (
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path>
                        </svg>
                    )}
                    </button>
                </div>

                <div className={`${isMenuOpen ? 'hidden' : 'block'} md:hidden fixed top-16 left-0 right-0 bg-white shadow-lg z-50`}
                id="mobile-menu-3">
                    <ul className="flex-col md:flex-row flex md:space-x-8 mt-4 md:mt-0 md:text-sm md:font-medium">
                        <li>
                            <NavLink to="/" onClick={closeMenu} 
                                className="text-gray-700 hover:bg-gray-50 border-b border-gray-100 md:hover:bg-transparent md:border-0 block pl-3 pr-4 py-2 md:hover:text-blue-700 md:p-0" 
                                aria-current="page">
                                    Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/articles"
                                onClick={closeMenu}
                                className="text-gray-700 hover:bg-gray-50 border-b border-gray-100 md:hover:bg-transparent md:border-0 block pl-3 pr-4 py-2 md:hover:text-blue-700 md:p-0">
                                    All articles
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/new"
                                onClick={closeMenu}
                                className="text-gray-700 hover:bg-gray-50 border-b border-gray-100 md:hover:bg-transparent md:border-0 block pl-3 pr-4 py-2 md:hover:text-blue-700 md:p-0">
                                    New
                            </NavLink>
                        </li>
                    </ul>
                </div>
                
                <div className="hidden md:flex md:w-auto" id="desktop-menu">
                    <ul className="flex flex-row space-x-8 mt-0 text-sm font-medium">
                        <li>
                            <NavLink
                                to="/"
                                className="text-gray-700 hover:text-blue-700 block py-2 pr-4 pl-3"
                            >
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="/articles"
                                className="text-gray-700 hover:text-blue-700 block py-2 pr-4 pl-3"
                            >
                                All articles
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="/new"
                                className="text-gray-700 hover:text-blue-700 block py-2 pr-4 pl-3"
                            >
                                New
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>

        </nav>
        
    </div>

    </header>
}