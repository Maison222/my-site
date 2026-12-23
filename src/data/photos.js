// Finds every picture in src/photos, so you only need to drop files in there.
const files = import.meta.glob('../photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const photos = Object.entries(files).map(([path, url]) => ({
  name: path.split('/').pop().replace(/\.\w+$/, '').toLowerCase(),
  url,
}))

// getPhotos('vex') returns vex.jpg first, then vex-2.jpg, vex-3.jpg...
export function getPhotos(name) {
  return photos
    .filter((p) => p.name === name || new RegExp(`^${name}-\\d+$`).test(p.name))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
    .map((p) => p.url)
}
