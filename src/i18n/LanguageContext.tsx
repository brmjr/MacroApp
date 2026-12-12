import React, { createContext, useContext, useEffect } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { AppLang, translateSkToCz } from './skToCz'

interface LanguageContextValue {
  lang: AppLang
  setLang: (lang: AppLang) => void
  toggleLang: () => void
  t: (sk: string, cz: string) => string
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'sk',
  setLang: () => {},
  toggleLang: () => {},
  t: (sk) => sk,
})

export const useLanguage = () => useContext(LanguageContext)

interface TextRecord {
  orig: string
  cz: string
}

interface AttrRecord {
  placeholder?: { orig: string; cz: string }
  title?: { orig: string; cz: string }
}

const textMemory = new WeakMap<Text, TextRecord>()
const attrMemory = new WeakMap<Element, AttrRecord>()

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useLocalStorage<AppLang>('makrosim_v2_lang', 'sk')

  useEffect(() => {
    document.documentElement.lang = lang === 'cz' ? 'cs' : 'sk'
    document.title =
      lang === 'cz'
        ? 'MakroSim v2 — Interaktivní Makroekonomie 2'
        : 'MakroSim v2 — Interaktívna Makroekonómia 2'
  }, [lang])

  useEffect(() => {
    const root = document.getElementById('root')
    if (!root) return

    let isApplying = false

    const processTextNode = (node: Text, targetLang: AppLang) => {
      const parentTag = node.parentElement?.tagName
      if (parentTag === 'SCRIPT' || parentTag === 'STYLE') return

      const current = node.nodeValue ?? ''
      if (!current.trim()) return

      const existing = textMemory.get(node)

      if (targetLang === 'cz') {
        if (existing && current === existing.cz) return
        const cz = translateSkToCz(current)
        textMemory.set(node, { orig: current, cz })
        if (cz !== current) {
          node.nodeValue = cz
        }
      } else {
        if (existing && current === existing.cz && existing.orig !== current) {
          node.nodeValue = existing.orig
        }
      }
    }

    const processElementAttrs = (el: Element, targetLang: AppLang) => {
      for (const attr of ['placeholder', 'title'] as const) {
        const val = el.getAttribute(attr)
        if (!val) continue
        const rec = attrMemory.get(el) ?? {}
        const entry = rec[attr]

        if (targetLang === 'cz') {
          if (entry && val === entry.cz) continue
          const cz = translateSkToCz(val)
          rec[attr] = { orig: val, cz }
          attrMemory.set(el, rec)
          if (cz !== val) el.setAttribute(attr, cz)
        } else {
          if (entry && val === entry.cz && entry.orig !== val) {
            el.setAttribute(attr, entry.orig)
          }
        }
      }
    }

    const walkSubtree = (rootNode: Node, targetLang: AppLang) => {
      isApplying = true
      try {
        if (rootNode.nodeType === Node.TEXT_NODE) {
          processTextNode(rootNode as Text, targetLang)
          return
        }
        if (rootNode.nodeType === Node.ELEMENT_NODE) {
          processElementAttrs(rootNode as Element, targetLang)
        }
        const walker = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT)
        let n = walker.nextNode()
        while (n) {
          if (n.nodeType === Node.TEXT_NODE) {
            processTextNode(n as Text, targetLang)
          } else if (n.nodeType === Node.ELEMENT_NODE) {
            processElementAttrs(n as Element, targetLang)
          }
          n = walker.nextNode()
        }
      } finally {
        isApplying = false
      }
    }

    // Apply immediately for current DOM
    walkSubtree(root, lang)

    if (lang !== 'cz') return

    // While in Czech mode, translate any newly rendered / updated React nodes automatically
    const observer = new MutationObserver((mutations) => {
      if (isApplying) return
      for (const m of mutations) {
        if (m.type === 'characterData' && m.target.nodeType === Node.TEXT_NODE) {
          walkSubtree(m.target, 'cz')
        } else if (m.type === 'childList') {
          m.addedNodes.forEach((added) => walkSubtree(added, 'cz'))
        }
      }
    })

    observer.observe(root, {
      subtree: true,
      childList: true,
      characterData: true,
    })

    return () => observer.disconnect()
  }, [lang])

  const value: LanguageContextValue = {
    lang,
    setLang,
    toggleLang: () => setLang((prev) => (prev === 'sk' ? 'cz' : 'sk')),
    t: (sk, cz) => (lang === 'cz' ? cz : sk),
  }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
