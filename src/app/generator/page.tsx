"use client"
/**
 * Generator page: draws background, optional image, and text onto canvas.
 * Provides controls and PNG download.
 */
import { useEffect, useRef, useState } from "react"

export default function GeneratorPage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [bg, setBg] = useState<string>("#0b0f14")
  const [gradient, setGradient] = useState<boolean>(true)
  const [text, setText] = useState<string>("Oddou Studio")
  const [file, setFile] = useState<File | null>(null)
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 1200, h: 1800 })

  useEffect(() => {
    const cvs = canvasRef.current
    if (!cvs) return
    cvs.width = size.w
    cvs.height = size.h
    const ctx = cvs.getContext("2d")
    if (!ctx) return

    if (gradient) {
      const g = ctx.createLinearGradient(0, 0, 0, size.h)
      g.addColorStop(0, bg)
      g.addColorStop(1, "#111827")
      ctx.fillStyle = g
    } else {
      ctx.fillStyle = bg
    }
    ctx.fillRect(0, 0, size.w, size.h)

    function drawImageOnCanvas(img: HTMLImageElement) {
      if (!ctx) return
      const ratio = Math.max(size.w / img.width, size.h / img.height)
      const nw = img.width * ratio
      const nh = img.height * ratio
      const nx = (size.w - nw) / 2
      const ny = (size.h - nh) / 2
      ctx.drawImage(img, nx, ny, nw, nh)
    }

    if (file) {
      const img = new Image()
      img.onload = () => {
        drawImageOnCanvas(img)
        drawText()
      }
      img.src = URL.createObjectURL(file)
    } else {
      drawText()
    }

    function drawText() {
      if (!ctx) return
      ctx.save()
      ctx.fillStyle = "#ffffff"
      ctx.shadowColor = "rgba(255,122,26,0.35)"
      ctx.shadowBlur = 24
      ctx.font = "bold 72px system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif"
      ctx.textAlign = "center"
      ctx.fillText(text, size.w / 2, size.h - 120)
      ctx.restore()
    }
  }, [bg, gradient, text, file, size])

  const download = () => {
    const cvs = canvasRef.current
    if (!cvs) return
    const url = cvs.toDataURL("image/png")
    const a = document.createElement("a")
    a.href = url
    a.download = "generated.png"
    a.click()
  }

  return (
    <div className="page-container py-20">
      <div className="baron mb-6 overflow-hidden text-4xl">Générateur d&apos;images</div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="glass rounded-2xl p-4">
          <div className="grid gap-3">
            <label className="grid gap-1">
              <span>Texte</span>
              <input className="glass rounded-lg p-2" value={text} onChange={e => setText(e.target.value)} />
            </label>
            <label className="grid gap-1">
              <span>Couleur de fond</span>
              <input className="glass rounded-lg p-2" type="color" value={bg} onChange={e => setBg(e.target.value)} />
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={gradient} onChange={e => setGradient(e.target.checked)} />
              <span>Gradient</span>
            </label>
            <label className="grid gap-1">
              <span>Image (optionnel)</span>
              <input type="file" accept="image/*" onChange={e => setFile(e.target.files?.[0] || null)} />
            </label>
            <label className="grid gap-1">
              <span>Taille</span>
              <div className="grid grid-cols-2 gap-2">
                <input className="glass rounded-lg p-2" type="number" min={400} value={size.w} onChange={e => setSize(s => ({ ...s, w: Number(e.target.value) }))} />
                <input className="glass rounded-lg p-2" type="number" min={400} value={size.h} onChange={e => setSize(s => ({ ...s, h: Number(e.target.value) }))} />
              </div>
            </label>
            <button className="btn" onClick={download}>Télécharger PNG</button>
          </div>
        </div>
        <div className="glass rounded-2xl p-4">
          <canvas ref={canvasRef} className="w-full h-auto rounded-xl" />
        </div>
      </div>
    </div>
  )
}
