
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import "./App.css";

function App() {
  const [videos, setVideos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const { ref, inView } = useInView({
    threshold: 0.5,
  });

  useEffect(() => {
    const fetchVideos = async () => {
      if (loading || !hasMore) return;

      try {
        setLoading(true);

        const response = await fetch(
          `https://api.dailymotion.com/videos?search=travel&fields=id,title,thumbnail_720_url&limit=12&page=${page}`
        );

        if (!response.ok) {
          throw new Error("API Error");
        }

        const data = await response.json();
        const newVideos = data.list || [];

        setVideos((prev) => {
          const unique = newVideos.filter(
            (video) =>
              !prev.some((item) => item.id === video.id)
          );

          return [...prev, ...unique];
        });

        if (newVideos.length === 0) {
          setHasMore(false);
        }

      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [page]);

  useEffect(() => {
    if (inView && !loading && hasMore) {
      setPage((prev) => prev + 1);
    }
  }, [inView]);

  return (
    <div className="app">

      <h1>REELVERSE 🚀</h1>

      <div className="reels-container">

        {videos.map((video) => (
          <div className="reel-card" key={video.id}>
            <iframe
              src={`https://www.dailymotion.com/embed/video/${video.id}`}
              title={video.title}
              allow="fullscreen; picture-in-picture"
              allowFullScreen
            />

            <h3>{video.title}</h3>
          </div>
        ))}

      </div>

      {/* InView Trigger */}
      <div ref={ref} className="inview-trigger">
        {loading
          ? "Loading More Reels... 🔥"
          : hasMore
          ? "Scroll to load more ↓"
          : "No More Videos"}
      </div>

    </div>
  );
}

export default App;
