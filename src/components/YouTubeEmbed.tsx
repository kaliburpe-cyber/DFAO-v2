/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Play } from 'lucide-react';

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
}

export default function YouTubeEmbed({ videoId, title }: YouTubeEmbedProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  // Clean the videoId if a full URL is passed
  const cleanId = videoId.includes('v=')
    ? videoId.split('v=')[1]?.split('&')[0]
    : videoId;

  return (
    <div className="relative aspect-video rounded-xl overflow-hidden bg-[#0F172A] shadow-md border border-[#E2E8F0] w-full">
      {!isLoaded ? (
        <button
          onClick={() => setIsLoaded(true)}
          className="absolute inset-0 w-full h-full group"
          aria-label={`Play video: ${title}`}
          type="button"
        >
          <img
            src={`https://img.youtube.com/vi/${cleanId || 'Youtubemp4'}/maxresdefault.jpg`}
            alt={`Video thumbnail: ${title}`}
            onError={(e) => {
              // Fallback if maxresdefault doesn't exist
              const target = e.target as HTMLImageElement;
              target.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800';
            }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-[#D97706] rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <Play className="w-6 h-6 text-white fill-current ml-1" aria-hidden="true" />
            </div>
          </div>
        </button>
      ) : (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${cleanId || 'dQw4w9WgXcQ'}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0"
        />
      )}
    </div>
  );
}
