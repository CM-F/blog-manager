import { useState, useEffect } from "react";
import { LineArticle } from "./List.tsx/LineArticle"


const ARTICLES = [{"id":1,"title":"Nothing But Ghosts (Nichts als Gespenster)","category":"Transportation","content":"matrix clicks-and-mortar vortals","createdAt":"12/29/2024","author":"Johann"},
{"id":2,"title":"Murder Party","category":"Public Utilities","content":"optimize innovative networks","createdAt":"10/30/2025","author":"Cal"},
{"id":3,"title":"CrissCross","category":"n/a","content":"unleash virtual architectures","createdAt":"4/21/2025","author":"Ophelia"},
{"id":4,"title":"Klip (Clip)","category":"Consumer Services","content":"morph bleeding-edge metrics","createdAt":"3/4/2025","author":"Cordelia"},
{"id":5,"title":"Tungsten","category":"n/a","content":"monetize bricks-and-clicks functionalities","createdAt":"9/18/2025","author":"Annadiana"},
{"id":6,"title":"Key, The","category":"n/a","content":"engage frictionless mindshare","createdAt":"1/1/2025","author":"Blakeley"},
{"id":7,"title":"Here Without Me (Inja bedoone man)","category":"Consumer Services","content":"streamline efficient bandwidth","createdAt":"6/1/2025","author":"Yetty"},
{"id":8,"title":"Woman Under the Influence, A","category":"n/a","content":"morph collaborative models","createdAt":"4/4/2025","author":"Ruth"},
{"id":9,"title":"Panda! Go Panda! (Panda kopanda)","category":"Finance","content":"synergize rich mindshare","createdAt":"11/2/2025","author":"Brantley"},
{"id":10,"title":"Complete History of My Sexual Failures, A","category":"Technology","content":"aggregate impactful relationships","createdAt":"4/1/2025","author":"Devlen"}]



export function AllArticles () {

  const [articles, setArticles] = useState(ARTICLES)

  useEffect(() => {
    const savedArticles = localStorage.getItem("articles")

    if (savedArticles) {
    const parsedArticles = JSON.parse(savedArticles)
    const mergedArticles = [...ARTICLES, ...parsedArticles]
    setArticles(mergedArticles)
    } else {
      setArticles(ARTICLES)
    }
  }, [])
    
    return <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-wrap -mx-4 -my-8">
          {articles.length > 0 ? (
          articles.map((article) => (
            <LineArticle key={article.id} article={article} />
          ))
        ) : (
          <p>No articles found.</p>
        )}
        </div>
      </div>
    </section>
}