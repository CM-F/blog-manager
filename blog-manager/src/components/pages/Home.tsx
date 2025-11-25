import { NavLink } from "react-router-dom";
import { Searchbar } from "./forms/Searchbar";

export function Home() {
  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl mb-6">
          Welcome to <span className="text-indigo-600">Blog 2 Work</span> !
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-4">
          For students, for juniors, for teachers...
        </p>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          This is your space of expression.
        </p>
      </div>

      <div className="max-w-3xl mx-auto mb-16">
        <h2 className="text-2xl font-semibold text-gray-800 text-center mb-8">
          Find an article
        </h2>
        <div className="flex justify-center">
          <Searchbar />
        </div>
      </div>

      <div className="max-w-2xl mx-auto text-center mb-16">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          You want to share your experiences ?
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Give it to the community !
        </p>
        <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200">
          <NavLink to="/new"> Write an article</NavLink>
        </button>
      </div>
    </main>
  );
}
