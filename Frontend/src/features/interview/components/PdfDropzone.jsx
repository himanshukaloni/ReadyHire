import { useState } from 'react'
export default function PdfDropzone({ file, onFile }) {
  const [over, setOver] = useState(false)
  const [error, setError] = useState('')
  const take = (f) => {
    if (!f) return
    const ok = f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
    setError(ok ? '' : 'That file is not a PDF. Choose a PDF resume.')
    onFile(ok ? f : null)
  }
  return (
    <label className={`drop ${over ? 'over' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]) }}>
      <input type="file" accept="application/pdf" className="sr" onChange={(e) => take(e.target.files[0])} />
      <b>Drop your resume PDF here</b><span>or click to choose a file</span>
      {file && <em className="chip low">{file.name}</em>}
      {error && <span className="error">{error}</span>}
    </label>
  )
}
