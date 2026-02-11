/**
 * Splits element text into word and character spans for animation.
 * Returns arrays of inner spans to target with GSAP.
 */
export type SplitResult = {
  chars: HTMLElement[]
  words: HTMLElement[]
}

export function splitText(el: HTMLElement, mode: "chars" | "words" | "both" = "both"): SplitResult {
  const text = el.textContent ?? ""
  const words = text.split(/(\s+)/)
  const wordSpans: HTMLElement[] = []
  const charSpans: HTMLElement[] = []

  const frag = document.createDocumentFragment()
  words.forEach((w) => {
    if (w.trim() === "") {
      frag.appendChild(document.createTextNode(w))
      return
    }
    const wSpan = document.createElement("span")
    wSpan.style.display = "inline-block"
    wSpan.style.overflow = "hidden"
    const wInner = document.createElement("span")
    wInner.style.display = "inline-block"
    wInner.textContent = w
    wSpan.appendChild(wInner)
    frag.appendChild(wSpan)
    wordSpans.push(wInner)

    if (mode === "chars" || mode === "both") {
      const chars = w.split("")
      wInner.textContent = ""
      chars.forEach((c) => {
        const cSpanWrap = document.createElement("span")
        cSpanWrap.style.display = "inline-block"
        cSpanWrap.style.overflow = "hidden"
        const cSpan = document.createElement("span")
        cSpan.style.display = "inline-block"
        cSpan.textContent = c
        cSpanWrap.appendChild(cSpan)
        wInner.appendChild(cSpanWrap)
        charSpans.push(cSpan)
      })
    }
  })
  el.textContent = ""
  el.appendChild(frag)

  return { chars: charSpans, words: wordSpans }
}
