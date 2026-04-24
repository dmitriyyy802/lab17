import { useEffect, useState } from "react";
import { fetchPhotos } from "../api/photosApi";

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const loadPhotos = async () => {
      setLoading(true);

      const data = await fetchPhotos(page, 4);
      setPhotos(data);

      setLoading(false);
    };

    loadPhotos();
  }, [page]);

  

    const nextPage = () => {
    setPage((prev) => prev + 1);
  };

  const prevPage = () => {
    setPage((prev) => (prev > 1 ? prev - 1 : 1));
  };

  return (
    <div>
      <h2>Gallery</h2>

      {loading && <p>Loading...</p>}

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {photos.map((photo) => (
          <div key={photo.id}>
            <img
              src={photo.download_url}
              alt={photo.author}
              width="200"
            />
            <p>{photo.author}</p>
          </div>
        ))}
      </div>

      <button onClick={prevPage}>Попередні</button>
      <button onClick={nextPage}>Наступні</button>
    </div>
  );
};

export default Gallery;

