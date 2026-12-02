// this is media loader utility component, it loads all the media files using fast-memory-cache.
import React from "react";
import { useState, useEffect } from "react";

const FastMemoryCache = require("fast-memory-cache");

const mediaCache = new FastMemoryCache({
  maxAge: 0, // 30 seconds
  maxSize: 104857600, // 100 mb   //80 mb === 83886080 // 50mb===52428800
  checkperiod: 3000, // 3 seconds
  automaticCollect: 2000, // 2 seconds
  dispose: (key, media) => {
    // Dispose logic to remove the media file from cache
    URL.revokeObjectURL(media.url);
  }
});

function loadMedia(url) {
  // Check if the media file is already in the cache
  let media = mediaCache.get(url);
  if (media) {
    return media;
  }

  // If not, create a new image object and load the media file
  media = new Image();
  media.src = url;

  // Add the media file to the cache
  mediaCache.set(url, media);

  // Return the loaded media file
  return media;
}

function removeMedia(url) {
  mediaCache.del(url);
}

function updateMedia(url) {
  let media = mediaCache.get(url);
  if (media) {
    // Update the media file in the cache
    media.src = url;
    mediaCache.set(url, media);
  }
}

export function Media({ url }) {
  const [media, setMedia] = useState(null);

  useEffect(() => {
    loadMedia(url).then(setMedia);
  }, [url]);

  function handleRemove() {
    removeMedia(url);
    setMedia(null);
  }

  function handleUpdate() {
    updateMedia(url);
    loadMedia(url).then(setMedia);
  }

  if (!media) {
    return <div>Loading media...</div>;
  }

  return (
    <div>
      <img src={media.src} alt="media" />
      <button onClick={handleRemove}>Remove</button>
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}
