import { useEffect } from 'react'

const DEFAULT_DESCRIPTION =
  'OPAL Scales by Wellworth Electronics, Salem. Precision, platform, bench and weighbridge scales. Weighing for a Better Tomorrow.'

/** Sets document.title and the meta description for the current page. Restores defaults on unmount. */
export function useSEO(title: string, description: string = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    const fullTitle = `${title} · OPAL Scales`
    document.title = fullTitle

    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    const previous = meta.content
    meta.content = description

    return () => {
      meta!.content = previous || DEFAULT_DESCRIPTION
    }
  }, [title, description])
}
