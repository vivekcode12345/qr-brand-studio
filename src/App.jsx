import React, { useRef, useState } from 'react'
import QRCode from 'react-qrcode-logo'

const App = () => {
  const [qrcodeValue, setQrcodeValue] = useState('https://github.com')
  const [qrcodeECL, setQrcodeECL] = useState('M')
  const [qrbgColor, setQrbgColor] = React.useState('#ffffff')
  const [qrfgColor, setQrfgColor] = React.useState('#0f172a')
  const [qrStyle, setQrStyle] = React.useState('square')
  const [eyeRadius, setEyeRadius] = React.useState(14)
  const [logoImage, setLogoImage] = React.useState('/favicon.svg')

  const handleUpload = (event) => {
    const file = event.target.files?.[0]
    if (!file) {
      return
    }
    const reader = new FileReader()
    reader.onload = (e) => {
      setLogoImage(e.target.result)
    }
    reader.readAsDataURL(file)
  }

  const qrcode = useRef(null)

  const downloadQRCode = () => {
    if (!qrcode.current) {
      return
    }
    qrcode.current.download({ name: 'qrcode', extension: 'png' })
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-100 px-4 py-10 md:px-10">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-cyan-300/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-orange-300/60 blur-3xl" />

      <section className="animate-fade-up relative mx-auto grid w-full max-w-6xl gap-6 rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-2xl backdrop-blur md:grid-cols-[1.05fr_0.95fr] md:p-8">
        <div className="space-y-5">
          <div className="space-y-2">
            <p className="inline-flex rounded-full bg-slate-900 px-3 py-1 text-xs tracking-widest text-white uppercase">Qr Studio</p>
            <h1 className="text-3xl font-bold leading-tight text-slate-900 md:text-4xl">Create branded QR codes in seconds</h1>
            <p className="text-sm text-slate-600 md:text-base">
              Style your QR, keep a default logo in the center, and export a clean PNG.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="md:col-span-2">
              <span className="mb-1.5 block text-sm font-medium text-slate-800">Url or text</span>
              <input
                type="text"
                placeholder="https://your-link.com"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                value={qrcodeValue}
                onChange={(e) => setQrcodeValue(e.target.value)}
              />
            </label>

            <label>
              <span className="mb-1.5 block text-sm font-medium text-slate-800">Error correction</span>
              <select
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                value={qrcodeECL}
                onChange={(e) => setQrcodeECL(e.target.value)}
              >
                <option value="L">L</option>
                <option value="M">M</option>
                <option value="Q">Q</option>
                <option value="H">H</option>
              </select>
            </label>

            <label>
              <span className="mb-1.5 block text-sm font-medium text-slate-800">Style</span>
              <select
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                value={qrStyle}
                onChange={(e) => setQrStyle(e.target.value)}
              >
                <option value="square">Square</option>
                <option value="dots">Dots</option>
                <option value="fluid">Fluid</option>
              </select>
            </label>

            <label>
              <span className="mb-1.5 block text-sm font-medium text-slate-800">Background color</span>
              <input type="color" value={qrbgColor} onChange={(e) => setQrbgColor(e.target.value)} className="h-12 w-full cursor-pointer rounded-xl border border-slate-300 bg-white p-2" />
            </label>

            <label>
              <span className="mb-1.5 block text-sm font-medium text-slate-800">Foreground color</span>
              <input type="color" value={qrfgColor} onChange={(e) => setQrfgColor(e.target.value)} className="h-12 w-full cursor-pointer rounded-xl border border-slate-300 bg-white p-2" />
            </label>

            <label className="md:col-span-2">
              <span className="mb-1.5 block text-sm font-medium text-slate-800">Eye roundness ({eyeRadius})</span>
              <input
                type="range"
                min={0}
                max={50}
                value={eyeRadius}
                onChange={(e) => setEyeRadius(Number(e.target.value))}
                className="w-full accent-cyan-600"
              />
            </label>

            <label className="md:col-span-2">
              <span className="mb-1.5 block text-sm font-medium text-slate-800">Custom center logo (optional)</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className="block w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-slate-700"
              />
            </label>

            <button
              type="button"
              className="md:col-span-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              onClick={() => setLogoImage('/favicon.svg')}
            >
              Use default logo
            </button>
          </div>
        </div>

        <div className="animate-float flex flex-col items-center justify-center rounded-2xl bg-linear-to-b from-slate-50 to-cyan-50 p-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-lg">
            <QRCode
              ref={qrcode}
              value={qrcodeValue || 'https://github.com'}
              ecLevel={qrcodeECL}
              size={280}
              bgColor={qrbgColor}
              fgColor={qrfgColor}
              logoImage={logoImage}
              logoHeight={44}
              logoWidth={44}
              removeQrCodeBehindLogo
              logoPadding={4}
              logoPaddingStyle="circle"
              qrStyle={qrStyle}
              eyeRadius={eyeRadius}
              quietZone={12}
            />
          </div>

          <button
            className="mt-5 w-full max-w-70 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-cyan-700"
            onClick={downloadQRCode}
          >
            Download PNG
          </button>

          <p className="mt-3 text-xs text-slate-500">Default center logo: public/favicon.svg</p>
        </div>
      </section>
    </main>
  )
}

export default App