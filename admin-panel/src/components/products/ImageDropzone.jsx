import { useDropzone } from 'react-dropzone'
import { Upload, X, ImageIcon } from 'lucide-react'
import { clsx } from 'clsx'

export default function ImageDropzone({ value = [], onChange, maxFiles = 10 }) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': [] },
    maxFiles: maxFiles - value.filter(v => v.url).length,
    onDrop: files => {
      const newFiles = files.map(f => ({
        file: f,
        preview: URL.createObjectURL(f),
        url: null, // will be filled after upload
      }))
      onChange([...value, ...newFiles])
    },
  })

  const remove = (idx) => {
    const updated = [...value]
    if (updated[idx].preview) URL.revokeObjectURL(updated[idx].preview)
    updated.splice(idx, 1)
    onChange(updated)
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Drop area */}
      <div
        {...getRootProps()}
        className={clsx(
          'border-2 border-dashed px-6 py-8 text-center cursor-pointer transition-all',
          isDragActive
            ? 'border-[var(--accent)] bg-[var(--accent)]/5'
            : 'border-[var(--border)] hover:border-[var(--accent)]/50 bg-[var(--surface)]'
        )}
      >
        <input {...getInputProps()} />
        <Upload size={24} className="mx-auto mb-2 text-[var(--text-muted)]" />
        <p className="text-sm text-[var(--text-muted)]">
          {isDragActive ? 'Відпустіть файли тут' : 'Перетягніть фото або натисніть для вибору'}
        </p>
        <p className="text-xs text-[var(--text-muted)] mt-1">PNG, JPG, WEBP до 10 МБ</p>
      </div>

      {/* Preview grid */}
      {value.length > 0 && (
        <div className="grid grid-cols-4 gap-2">
          {value.map((img, idx) => (
            <div key={idx} className="relative aspect-square group border border-[var(--border)]">
              <img
                src={img.url || img.preview}
                alt=""
                className="w-full h-full object-cover"
              />
              {/* Upload progress */}
              {img.progress !== undefined && img.progress < 100 && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <span className="text-white text-sm font-medium">{img.progress}%</span>
                </div>
              )}
              {/* Remove button */}
              <button
                type="button"
                onClick={() => remove(idx)}
                className="absolute top-1 right-1 w-5 h-5 bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={12} />
              </button>
              {/* Main badge */}
              {idx === 0 && (
                <div className="absolute bottom-1 left-1 bg-[var(--accent)] text-[var(--bg)] text-[9px] px-1.5 py-0.5 uppercase tracking-wider font-medium">
                  Головне
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
