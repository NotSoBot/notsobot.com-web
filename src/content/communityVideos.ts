import magikSeitanPoster from '@/assets/community/magik-seitan.jpg';


// Videos people made with NotSoBot, shown on the home page and on the command they were made with. They play from
// YouTube's own player, loaded only once someone presses play (`YouTubeVideo`); the poster is a copy kept here so
// nothing is fetched from YouTube before that
export interface CommunityVideo {
  // the YouTube video id (the `v` in its link)
  id: string,
  title: string,
  author: string,
  authorUrl: string,
  year: number,
  poster: string,
  // the command it was made with (`Command.id`), its drawer shows the video too
  commandId: string,
}


export const COMMUNITY_VIDEOS: ReadonlyArray<CommunityVideo> = [
  {
    id: 'UlRjQUW8qa8',
    title: '.magik',
    author: 'Seitan',
    authorUrl: 'https://www.youtube.com/@seitan3367',
    year: 2017,
    poster: magikSeitanPoster,
    commandId: 'media.iv.manipulation.magik',
  },
];


// the one the home page shows
export const FEATURED_COMMUNITY_VIDEO = COMMUNITY_VIDEOS[0];


export function communityVideoFor(commandId: string): CommunityVideo | undefined {
  return COMMUNITY_VIDEOS.find((video) => video.commandId === commandId);
}


export function youtubeWatchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
}
