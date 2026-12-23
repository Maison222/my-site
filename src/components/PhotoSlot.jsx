// Shows a photo. With no photo yet, it shows a reminder on your computer only.
// Visitors to the live site never see the reminder.
export default function PhotoSlot({ url, name, alt, className, position }) {
  if (url) return <img className={className} src={url} alt={alt} style={{ objectPosition: position }} />
  if (import.meta.env.DEV) {
    return <div className={`${className} photo-missing`}>Add {name}.jpg to src/photos</div>
  }
  return null
}
