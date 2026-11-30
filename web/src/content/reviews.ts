/*
 * Creator reviews. Every quoted word is copied from the text the creator put
 * on screen (title cards and burnt-in captions), checked frame by frame.
 * Handles and original URLs are not in the files we have: TODO_CLIENT.
 */
export type Review = {
  id: string
  video: string
  poster: string
  posterAlt: string
  durationLabel: string
  title: string
  quotes: readonly string[]
  branch: string
  creator: string | null
  url: string | null
}

export const reviews: readonly Review[] = [
  {
    id: 'didnt-regret-it',
    video: '/videos/review-i-didnt-regret-it.mp4',
    poster: '/images/reviews/didnt-regret-it-poster.jpg',
    posterAlt: 'The orange and white Àmàlà Tiwa n Tiwa building in Ikorodu',
    durationLabel: '1:47',
    title: 'Discovered a beautiful amala spot in Ikorodu',
    quotes: ['I am impressed', 'I say it’s affordable'],
    branch: 'Ikorodu',
    creator: null,
    url: null,
  },
  {
    id: 'best-amala-spot',
    video: '/videos/review-best-amala-spot-ikorodu.mp4',
    poster: '/images/reviews/best-amala-spot-poster.jpg',
    posterAlt: 'Close-up of a plate of amala soup with assorted meat',
    durationLabel: '0:52',
    title: 'Where is the best amala spot in Ikorodu??',
    quotes: [],
    branch: 'Ikorodu',
    creator: null,
    url: null,
  },
]
