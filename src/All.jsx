import React, { useEffect, useState } from 'react';

export default function AllImages() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch('http://localhost:4000/images')
      .then(res => res.json())
      .then(data => setImages(data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2>All Images</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {images.map(img => (
          <div key={img._id} style={{ margin: 10 }}>
            <img src={img.url} alt={img.name} width={200} />
            <p>{img.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
