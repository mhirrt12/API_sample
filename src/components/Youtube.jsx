import React, { useEffect, useState } from 'react'

export default function Youtube() {

  const [video, setVideos] = useState([]);

  useEffect(() => {
    fetch(
      "https://www.googleapis.com/youtube/v3/search?key=AIzaSyD5gIyrllMPRWrEOnqWGkmbPmdsCQm4kj8&channelId=UCE_M8A5yxnLfW0KghEeajjw&part=snippet&order=date&type=video&maxResults=5"
    )
      .then((res) => res.json())
      .then((data) => {
        setVideos(data.items);
      });
  }, []);

  return (
    <div>
      <h1>API fetch practice from Apple YouTube channel</h1>

      {video.map((v) => (
        <div key={v.id.videoId}>
          <h3>{v.snippet.title}</h3>

          <iframe
            width="500"
            height="300"
            src={`https://www.youtube.com/embed/${v.id.videoId}`}
            title="youtube video"
          ></iframe>

        </div>
      ))}

    </div>
  );
}