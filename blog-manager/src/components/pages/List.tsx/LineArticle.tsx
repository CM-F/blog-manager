import { NavLink } from "react-router-dom";

interface Article {
  id: string | number;
  title: string;
  content: string;
  author?: string;
  category: string;
  createdAt: string | Date;
}

export function LineArticle ({article} : {article: Article}) {

  const date = new Date(article.createdAt)
  const monthName = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  
  const shortMonth = monthName[date.getMonth()].slice(0, 3)

    return <div className="py-8 px-4 w-full sm:w-1/2 md:w-1/3 lg:w-1/3 mx-auto rounded-lg border border-transparent hover:border-blue-500 transition-colors duration-250">
            <div className="h-full flex items-start">
              <div className="w-12 flex-shrink-0 flex flex-col text-center leading-none">
                <span className="text-gray-500 pb-2 mb-2 border-b-2 border-gray-200">
                  {shortMonth}
                  </span>
                <span className="font-medium text-lg text-gray-800 title-font leading-none">
                  {date.getDate()}
                  </span>
              </div>
              <div className="flex-grow pl-6">
              <NavLink to={`/articles/${article.id}`}>
                <h2 className="tracking-widest text-xs title-font font-medium text-blue-500 mb-1">
                  CATEGORY {article.category}
                  </h2>
                <h1 className="title-font text-xl font-medium text-gray-900 mb-3">
                  {article.title}
                  </h1>
                <p className="leading-relaxed mb-5">
                  {article.content}
                  </p>
                <a className="inline-flex items-center">
                  <img alt="blog" src="https://dummyimage.com/103x103" className="w-8 h-8 rounded-full flex-shrink-0 object-cover object-center" />
                  <span className="flex-grow flex flex-col pl-3">
                    <span className="title-font font-medium text-gray-900">
                      {article.author || "Anonymous"}
                      </span>
                  </span>
                </a>
              </NavLink>
              </div>
            </div>
        </div>
}