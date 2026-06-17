import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Modal, Input, Textarea, Select, Button } from '../ui'
import VariantsEditor from './VariantsEditor'
import { reserveProductId, uploadProductImages } from '../../lib/productsService'

const MATERIALS = [
  '100% бавовна',
  '95% бавовна / 5% еластан',
  '100% поліестер',
  '80% вовна / 20% поліамід',
  'Джинс',
  'Льон',
  'Шовк',
]

function tagsToInputValue(tags) {
  if (Array.isArray(tags)) return tags.join(', ')
  return tags || ''
}

function normalizeTags(tags) {
  if (Array.isArray(tags)) {
    return tags.map(tag => String(tag).trim()).filter(Boolean)
  }

  return String(tags || '').split(',').map(tag => tag.trim()).filter(Boolean)
}

export default function ProductForm({ open, onClose, onSubmit, initial, categories }) {
  const {
    register, handleSubmit, reset,
    formState: { errors, isSubmitting },
  } = useForm()

  const [variants, setVariants] = useState([])
  const [uploadProgress, setUploadProgress] = useState({})
  const [saveError, setSaveError] = useState('')

  const categoryOptions = [...categories].sort((a, b) =>
    (a.level ?? 0) - (b.level ?? 0)
    || (a.order ?? 0) - (b.order ?? 0)
    || String(a.name || '').localeCompare(String(b.name || ''), 'uk')
  )

  useEffect(() => {
    if (open) {
      if (initial) {
        const { variants: v, ...rest } = initial
        reset({ ...rest, tags: tagsToInputValue(rest.tags) })
        setVariants(v || [])
      } else {
        reset({
          name: '', slug: '', description: '',
          basePrice: '', salePrice: '',
          categoryId: '', material: '', isActive: true,
          tags: '',
        })
        setVariants([])
      }
    }
  }, [open, initial, reset])

  async function handleSave(values) {
    setSaveError('')
    try {
      const processedVariants = []
      const productId = initial?.id || reserveProductId()

      for (let i = 0; i < variants.length; i++) {
        const variant = variants[i]
        const colorCode = variant.color?.code || `color${i}`

        const toUpload = (variant.images || []).filter(img => img.file)
        const existing = (variant.images || []).filter(img => img.url && !img.file).map(img => img.url)

        let uploadedUrls = []
        if (toUpload.length > 0) {
          setUploadProgress(prev => ({ ...prev, [i]: 0 }))
          uploadedUrls = await uploadProductImages(
            productId,
            colorCode,
            toUpload.map(img => img.file),
            (fileIdx, p) => setUploadProgress(prev => ({ ...prev, [`${i}_${fileIdx}`]: p }))
          )
        }

        const allUrls = [...existing, ...uploadedUrls]
        const totalStock = Object.values(variant.sizes || {}).reduce((a, b) => a + (Number(b) || 0), 0)

        processedVariants.push({
          color: variant.color,
          sku: variant.sku || '',
          sizes: variant.sizes || {},
          stock: totalStock,
          images: allUrls,
          isActive: true,
        })
      }

      const availableColors = processedVariants.map(v => v.color).filter(Boolean)
      const availableSizes = [...new Set(
        processedVariants.flatMap(v => Object.keys(v.sizes || {}))
      )]
      const totalStock = processedVariants.reduce((a, v) => a + v.stock, 0)

      const images = processedVariants.flatMap(v => v.images || [])
      const mainImageUrl = images[0] || ''
      const basePrice = Number(values.basePrice)
      const salePrice = values.salePrice ? Number(values.salePrice) : null

      const cat = categories.find(c => c.id === values.categoryId)
      const categoryPathIds = cat ? [...(cat.path || []), cat.id] : []
      const categoryPathNames = cat ? [...(cat.pathNames || []), cat.name] : []

      const productData = {
        name: values.name.trim(),
        slug: values.slug.trim().toLowerCase().replace(/\s+/g, '-'),
        description: values.description || '',
        basePrice,
        salePrice,
        price: salePrice || basePrice,
        currency: 'UAH',
        categoryId: values.categoryId,
        categoryPath: cat?.path || [],
        categoryPathIds,
        categoryPathNames,
        material: values.material || '',
        tags: normalizeTags(values.tags),
        availableColors,
        availableSizes,
        sizes: availableSizes,
        totalStock,
        images,
        mainImageUrl,
        rating: initial?.rating || 0,
        reviewsCount: initial?.reviewsCount || 0,
        isActive: values.isActive === true || values.isActive === 'true',
      }

      await onSubmit(productData, processedVariants, productId)
      setUploadProgress({})
      onClose()
    } catch (err) {
      console.error(err)
      setSaveError(err.message || 'Не вдалося зберегти товар')
      throw err
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={initial ? `Редагувати: ${initial.name}` : 'Новий товар'}
      size="xl"
    >
      <form onSubmit={handleSubmit(handleSave)} className="flex flex-col gap-6">
        <section className="flex flex-col gap-4">
          <h3 className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest border-b border-[var(--border)] pb-2">
            Основна інформація
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Назва товару"
              placeholder="Базова футболка oversize"
              error={errors.name?.message}
              {...register('name', { required: 'Назва обовʼязкова' })}
            />
            <Input
              label="Slug"
              placeholder="basic-oversize-tshirt"
              error={errors.slug?.message}
              {...register('slug', { required: 'Slug обовʼязковий' })}
            />
          </div>
          <Textarea
            label="Опис"
            placeholder="Детальний опис товару..."
            {...register('description')}
          />
        </section>

        <section className="flex flex-col gap-4">
          <h3 className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest border-b border-[var(--border)] pb-2">
            Ціна та категорія
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <Input
              label="Ціна (UAH)"
              type="number"
              min="0"
              placeholder="599"
              error={errors.basePrice?.message}
              {...register('basePrice', { required: 'Ціна обовʼязкова', min: { value: 0, message: 'Не менше 0' } })}
            />
            <Input
              label="Ціна зі знижкою"
              type="number"
              min="0"
              placeholder="449"
              {...register('salePrice')}
            />
            <Select
              label="Категорія"
              error={errors.categoryId?.message}
              {...register('categoryId', { required: 'Категорія обовʼязкова' })}
            >
              <option value="">- оберіть категорію -</option>
              {categoryOptions.map(c => (
                <option key={c.id} value={c.id}>
                  {[...(c.pathNames || []), c.name].join(' / ')}
                </option>
              ))}
            </Select>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h3 className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest border-b border-[var(--border)] pb-2">
            Деталі
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <Select label="Матеріал" {...register('material')}>
              <option value="">- оберіть матеріал -</option>
              {MATERIALS.map(m => <option key={m} value={m}>{m}</option>)}
            </Select>
            <Input
              label="Теги (через кому)"
              placeholder="new, bestseller, oversize"
              {...register('tags')}
            />
          </div>
          <Select label="Статус" {...register('isActive')}>
            <option value="true">Активний (відображається в магазині)</option>
            <option value="false">Прихований</option>
          </Select>
        </section>

        <section className="flex flex-col gap-4">
          <h3 className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest border-b border-[var(--border)] pb-2">
            Варіанти (колір / розміри / фото)
          </h3>
          <VariantsEditor value={variants} onChange={setVariants} />
        </section>

        {Object.keys(uploadProgress).length > 0 && (
          <div className="text-sm text-[var(--text-muted)] bg-[var(--surface)] px-4 py-3 border border-[var(--border)]">
            Завантаження зображень...
          </div>
        )}

        {saveError && (
          <div className="text-sm text-[var(--danger)] bg-[var(--danger)]/10 px-4 py-3 border border-[var(--danger)]/30">
            {saveError}
          </div>
        )}

        <div className="flex justify-end gap-3 pt-2 border-t border-[var(--border)]">
          <Button type="button" variant="secondary" onClick={onClose}>Скасувати</Button>
          <Button type="submit" loading={isSubmitting}>
            {initial ? 'Зберегти зміни' : 'Створити товар'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
