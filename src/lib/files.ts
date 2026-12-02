/**
 * Hands a generated file to the phone's share sheet so it can leave the device, falling
 * back to a download where sharing files is unsupported (desktop, mostly).
 */
export async function handOffFile(file: File): Promise<'shared' | 'downloaded' | 'cancelled'> {
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] })
      return 'shared'
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return 'cancelled'
      // Sharing is unavailable for some other reason — fall through to a plain download.
    }
  }

  // In the document and revoked late: a detached anchor, or a URL revoked in the same
  // tick as the click, silently cancels the download in some browsers.
  const url = URL.createObjectURL(file)
  const a = document.createElement('a')
  a.href = url
  a.download = file.name
  a.style.display = 'none'
  document.body.append(a)
  a.click()
  setTimeout(() => {
    a.remove()
    URL.revokeObjectURL(url)
  }, 10_000)

  return 'downloaded'
}
