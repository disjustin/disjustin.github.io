const files = import.meta.glob(['./photos/*', '!./photos/*.md'], {
  eager: true,
  query: '?url',
  import: 'default',
})

export function photoUrl(file) {
  const url = files[`./photos/${file}`]
  if (!url) {
    throw new Error(`Photo "${file}" is listed in bookData.js but is not in src/holiday-book/photos`)
  }
  return url
}
