import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

/** Map original CDN filename to local public path */
export function asset(name) {
  if (!name) return ''
  // If already a local path
  if (name.startsWith('/assets/')) return name
  // Strip CDN prefix if present
  const cleaned = name
    .replace(/^https:\/\/cdn\.prod\.website-files\.com\/[^/]+\//, '')
    .split('/')
    .pop()
  const decoded = decodeURIComponent(cleaned)
  // Sanitize the same way we saved files
  const safe = decoded.replace(/[ ()@]/g, '_').replace(/_+/g, '_')
  return `/assets/images/${safe}`
}
