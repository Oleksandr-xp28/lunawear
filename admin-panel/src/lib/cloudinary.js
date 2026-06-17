const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

function assertCloudinaryConfig() {
  if (!CLOUD_NAME || !UPLOAD_PRESET) {
    throw new Error('Cloudinary is not configured. Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET in admin-panel/.env.')
  }
}

function formatCloudinaryError(message) {
  if (/upload preset must be whitelisted for unsigned uploads/i.test(message)) {
    return `Cloudinary upload failed: upload preset "${UPLOAD_PRESET}" must be enabled for unsigned uploads. In Cloudinary, open Settings -> Upload -> Upload presets, edit "${UPLOAD_PRESET}", and set Signing Mode to Unsigned.`
  }

  return `Cloudinary upload failed: ${message}`
}

export function uploadImage(file, folder, onProgress) {
  assertCloudinaryConfig()

  return new Promise((resolve, reject) => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', UPLOAD_PRESET)
    formData.append('folder', folder)

    const xhr = new XMLHttpRequest()
    xhr.open('POST', `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`)

    xhr.upload.onprogress = e => {
      if (e.lengthComputable && onProgress) {
        onProgress(Math.round((e.loaded / e.total) * 100))
      }
    }

    xhr.onload = () => {
      if (xhr.status === 200) {
        try {
          const response = JSON.parse(xhr.responseText)
          if (!response.secure_url) {
            reject(new Error('Cloudinary upload finished without an image URL.'))
            return
          }
          resolve(response.secure_url)
        } catch {
          reject(new Error('Cloudinary upload returned an invalid response.'))
        }
      } else {
        let message = xhr.statusText || `HTTP ${xhr.status}`
        try {
          message = JSON.parse(xhr.responseText)?.error?.message || message
        } catch {}
        reject(new Error(formatCloudinaryError(message)))
      }
    }

    xhr.onerror = () => reject(new Error('Cloudinary upload network error'))
    xhr.send(formData)
  })
}

export async function uploadProductImages(productId, colorCode, files, onProgress) {
  const folder = `products/${productId}`
  const urls = []
  for (let i = 0; i < files.length; i++) {
    const url = await uploadImage(
      files[i],
      folder,
      p => onProgress && onProgress(i, p)
    )
    urls.push(url)
  }
  return urls
}
