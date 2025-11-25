import { useState } from "react";

interface Article {
  id: string | number;
  title: string;
  content: string;
  author?: string;
  category: string;
  createdAt: string | Date;
}

export function CreateNewArticle() {
  // ==================== pick-up articles if present in localStorage
  const [createdArticles, setCreatedArticles] = useState<Article[]>(() => {
    const savedArticles = localStorage.getItem("articles");
    return savedArticles ? JSON.parse(savedArticles) : [];
  })

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    content: "",
  })


  const [errors, setErrors] = useState({
    title: "",
    category: "",
    content: ""
  })

  // ======================= for input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    
    const { id, value } = e.target
    
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }))

    if (errors[id as keyof typeof errors]) {
      setErrors((prev) => ({
        ...prev,
        [id]: "",
      }));
    }
  }


  // ====================== for submit
  const handleSubmit = (e: React.FormEvent) => {

    e.preventDefault();

    let isValid = true
    const newErrors = { title: "", category: "", content: "" }

    if (!formData.title.trim()) {
      newErrors.title = "The title is necessary."
      isValid = false
    }

    if (!formData.category.trim()) {
      newErrors.category = "The category is necessary."
      isValid = false
    }

    if (!formData.content.trim()) {
      newErrors.content = "The content is necessary."
      isValid = false
    }

    setErrors(newErrors)

    if (!isValid) {
      return
    }

    const newArticle: Article = {
      id: Date.now(),
      title: formData.title,
      content: formData.content,
      author: formData.author,
      category: formData.category,
      createdAt: new Date().toISOString(),
    }

    const updatedArticles = [...createdArticles, newArticle]
    setCreatedArticles(updatedArticles)

    localStorage.setItem("articles", JSON.stringify(updatedArticles))

    setFormData({
      title: "",
      author: "",
      category: "",
      content: "",
    })
  }

  // ====================== JSX
  return (
   <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Create a New Article
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Title
            </label>
            <input
              type="text"
              id="title"
              placeholder="Enter the title of your article..."
              value={formData.title}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border ${
                errors.title ? "border-red-500" : "border-gray-300"
              } rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none`}
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600">{errors.title}</p>
            )}
          </div>

          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Author
            </label>
            <input
              type="text"
              id="author"
              placeholder="Enter your name..."
              value={formData.author}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Category
            </label>
            <input
              type="text"
              id="category"
              placeholder="Enter the category..."
              value={formData.category}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border ${
                errors.category ? "border-red-500" : "border-gray-300"
              } rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none`}
            />
            {errors.category && (
              <p className="mt-1 text-sm text-red-600">{errors.category}</p>
            )}
          </div>

          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Content
            </label>
            <textarea
              id="content"
              placeholder="Write your article content here..."
              value={formData.content}
              onChange={handleInputChange}
              rows={8}
              className={`w-full px-4 py-2 border ${
                errors.content ? "border-red-500" : "border-gray-300"
              } rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none`}
            />
            {errors.content && (
              <p className="mt-1 text-sm text-red-600">{errors.content}</p>
            )}
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
            >
              Publish Article
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
