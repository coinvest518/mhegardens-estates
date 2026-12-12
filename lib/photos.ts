/**
 * Free-to-use photos from Unsplash (Unsplash License: free for commercial use, no permission needed;
 * credit is not required but we give it). Only images.unsplash.com photos, never Unsplash+.
 * Images load straight from Unsplash's image CDN; `img(photo, width)` asks it for a resized copy.
 */
export type Photo = {
  id: string
  raw: string
  alt: string
  by: string
  byUrl: string
  page: string
}

const P = (id: string, raw: string, alt: string, by: string, username: string, slug: string): Photo => ({
  id,
  raw,
  alt,
  by,
  byUrl: `https://unsplash.com/@${username}?utm_source=mhe_gardens&utm_medium=referral`,
  page: `https://unsplash.com/photos/${slug}?utm_source=mhe_gardens&utm_medium=referral`,
})

export const PHOTOS = {
  vacantLand: P(
    "PFd8tS5eDSE",
    "https://images.unsplash.com/photo-1760285878002-f471bbbee583",
    "An open green lot with a wooden fence along one side and trees behind it",
    "bob marino",
    "sencha",
    "dark-wooden-fence-borders-a-green-field-with-trees-PFd8tS5eDSE",
  ),
  openLand: P(
    "9d33wIMMzoE",
    "https://images.unsplash.com/photo-1494187570835-b188e7f0f26e",
    "An open green field of land under a wide sky",
    "Dawid Zawiła",
    "davealmine",
    "green-grass-fiels-9d33wIMMzoE",
  ),
  newHome: P(
    "w-W1Nznmw3w",
    "https://images.unsplash.com/photo-1628744448839-a475cc0e90c3",
    "The front of a new white and wood-trimmed house with trees and a blue sky",
    "Zac Gudakov",
    "zacgudakov",
    "white-and-brown-wooden-house-near-green-trees-under-blue-sky-during-daytime-w-W1Nznmw3w",
  ),
  firstKeys: P(
    "bqUZEAeWuok",
    "https://images.unsplash.com/photo-1741156386380-0236c72eb6f9",
    "A hand holding a set of house keys in front of a home's entrance",
    "Jakub Żerdzicki",
    "jakubzerdzicki",
    "holding-house-keys-in-front-of-the-entrance-bqUZEAeWuok",
  ),
  auctionHouse: P(
    "VnA_29VRspA",
    "https://images.unsplash.com/photo-1773414511367-161da8c891eb",
    "An older two-story brick house with a front porch and shutters",
    "Roger Starnes Sr",
    "rstar50",
    "old-brick-house-with-a-porch-and-shutters-VnA_29VRspA",
  ),
  fixerUpper: P(
    "1m2WWpFYtqs",
    "https://images.unsplash.com/photo-1787094673073-2f2c9a413469",
    "A light blue Victorian house with a wrap-around porch that needs restoring",
    "Roger Starnes Sr",
    "rstar50",
    "victorian-house-with-wrap-around-porch-1m2WWpFYtqs",
  ),
} satisfies Record<string, Photo>

/** A resized, cropped copy from Unsplash's image CDN. */
export function img(p: Photo, width: number, height?: number) {
  const size = height ? `&h=${height}` : ""
  return `${p.raw}?w=${width}${size}&q=75&auto=format&fit=crop`
}
