import { useEffect, useState } from "react";

export default function MediumBlogs() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const url =
      "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@sabinonweb";

    fetch(url)
      .then((res) => res.json())
      .then((data) => setBlogs(data.items))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="font-mono text-green-400">
      <p>{"> fetch medium posts..."}</p>

      {blogs.map((blog, i) => (
        <div
          key={i}
          className="cursor-pointer hover:text-white"
          onClick={() => window.open(blog.link, "_blank")}
        >
          {"> " + blog.title}
        </div>
      ))}
    </div>
  );
}
