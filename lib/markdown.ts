import { marked } from 'marked'

marked.setOptions({
  gfm: true,
  breaks: true,
})

/**
 * Convert a markdown string to an HTML string.
 * Post content in Cosmic is authored as markdown, so it must be
 * converted before being rendered via dangerouslySetInnerHTML.
 * If the value already looks like HTML (starts with a tag), it is
 * returned as-is so legacy HTML content keeps working.
 */
export function markdownToHtml(markdown: string): string {
  if (!markdown) return ''
  const trimmed = markdown.trimStart()
  if (trimmed.startsWith('<')) return markdown
  return marked.parse(markdown, { async: false }) as string
}
