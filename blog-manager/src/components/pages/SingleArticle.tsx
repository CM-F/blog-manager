import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

interface Article {
  id: string | number;
  title: string;
  content: string;
  author?: string;
  category: string;
  createdAt: string | Date;
}

export function SingleArticle() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [article, setArticle] = useState<Article | null>(null);
  const [editData, setEditData] = useState({
    title: "",
    content: "",
    category: "",
    author: "",
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const savedArticles = localStorage.getItem("articles")
    if (savedArticles) {
      const articles: Article[] = JSON.parse(savedArticles)
      
      
      const articleId = id ? parseInt(id, 10) : id

      const foundArticle = articles.find((a) =>
        a.id === articleId || (typeof a.id === "number" && a.id === parseInt(id!, 10))
      )

      setArticle(foundArticle || null)
      if (foundArticle) {
        setEditData({
          title: foundArticle.title,
          content: foundArticle.content,
          category: foundArticle.category,
          author: foundArticle.author || "",
        });
      }
    }
  }, [id]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!article) return;
    const savedArticles = localStorage.getItem("articles");
    if (savedArticles) {
      const articles: Article[] = JSON.parse(savedArticles);
      const updatedArticles = articles.map((a) =>
        a.id === article.id
          ? {
              ...a,
              title: editData.title,
              content: editData.content,
              category: editData.category,
              author: editData.author,
            }
          : a
      );
      localStorage.setItem("articles", JSON.stringify(updatedArticles));
      setArticle({ ...article, ...editData });
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    if (!article) return;
    if (window.confirm("Are you sure you want to delete this article ?")) {
      const savedArticles = localStorage.getItem("articles");
      if (savedArticles) {
        const articles: Article[] = JSON.parse(savedArticles);
        const filteredArticles = articles.filter((a) => a.id !== article.id);
        localStorage.setItem("articles", JSON.stringify(filteredArticles));
        navigate("/articles");
      }
    }
  };

  if (!article) {
    return (
      <main>
        <p>Article not found.</p>
      </main>
    );
  }

  return (
    <main>
      <div className="container px-5 py-24 mx-auto">
        <div className="lg:w-2/3 mx-auto">
          {isEditing ? (
            <div >
              <input
                type="text"
                value={editData.title}
                onChange={(e) =>
                  setEditData({ ...editData, title: e.target.value })
                }
                className="w-full p-2 mb-4 border rounded"
              />
              <textarea
                value={editData.content}
                onChange={(e) =>
                  setEditData({ ...editData, content: e.target.value })
                }
                className="w-full p-2 mb-4 border rounded"
              />
              <input
                type="text"
                value={editData.category}
                onChange={(e) =>
                  setEditData({ ...editData, category: e.target.value })
                }
                className="w-full p-2 mb-4 border rounded"
              />
              <input
                type="text"
                value={editData.author}
                onChange={(e) =>
                  setEditData({ ...editData, author: e.target.value })
                }
                className="w-full p-2 mb-4 border rounded"
              />
              <button
                onClick={handleSave}
                className="bg-green-500 text-white px-4 py-2 rounded mr-2"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-500 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          ) : (
            <div>
              <h1 className="text-3xl font-bold mb-4">{article.title}</h1>
              <p className="text-gray-600 mb-2">Catégorie: {article.category}</p>
              <p className="text-gray-600 mb-4">
                Auteur: {article.author || "Anonymous"}
              </p>
              <p className="mb-8">
                {new Date(article.createdAt).toLocaleDateString()}
              </p>
              <p className="mb-8">{article.content}</p>
              <button
                onClick={handleEdit}
                className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
