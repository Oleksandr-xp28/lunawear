import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { RefreshCw } from 'lucide-react'
import { Modal, Input, Select, Button } from '../ui'
import { slugifyCategory } from '../../lib/categoriesService'

export default function CategoryForm({ open, onClose, onSubmit, initial, defaultValues, categories }) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm()

  const level = watch('level')
  const name = watch('name')
  const slug = watch('slug')
  const lvl = Number(level || initial?.level || defaultValues?.level || 1)
  const parentLevel = lvl - 1
  const descendants = initial?.id
    ? categories.filter(c => (c.path || []).includes(initial.id))
    : []
  const possibleParents = categories.filter(c =>
    c.level === parentLevel
      && c.id !== initial?.id
      && !(c.path || []).includes(initial?.id)
  )

  useEffect(() => {
    if (!open) return
    reset(initial
      ? {
          ...initial,
          level: String(initial.level || 1),
          parentId: initial.parentId || '',
          order: String(initial.order || 0),
          isActive: String(initial.isActive !== false),
        }
      : {
          name: '',
          slug: '',
          level: String(defaultValues?.level || 1),
          parentId: defaultValues?.parentId || '',
          order: '0',
          isActive: 'true',
        }
    )
  }, [open, initial, defaultValues, reset])

  useEffect(() => {
    if (lvl === 1) setValue('parentId', '')
  }, [lvl, setValue])

  function generateSlug() {
    setValue('slug', slugifyCategory(name), { shouldValidate: true, shouldDirty: true })
  }

  async function handleSave(values) {
    const data = {
      name: values.name.trim(),
      slug: slugifyCategory(values.slug || values.name),
      level: Number(values.level),
      parentId: values.parentId || null,
      order: Number(values.order) || 0,
      isActive: values.isActive === true || values.isActive === 'true',
    }

    if (data.level > 1 && !data.parentId) {
      setError('parentId', { message: 'Оберіть батьківську категорію' })
      return
    }

    const parent = data.parentId ? categories.find(c => c.id === data.parentId) : null
    if (data.level > 1 && (!parent || parent.level !== data.level - 1)) {
      setError('parentId', { message: 'Оберіть категорію попереднього рівня' })
      return
    }

    const duplicate = categories.find(c => c.slug === data.slug && c.id !== initial?.id)
    if (duplicate) {
      setError('slug', { message: 'Категорія з таким slug вже існує' })
      return
    }

    if (initial?.id && descendants.length && data.level !== initial.level) {
      setError('level', { message: 'Спочатку перемістіть або видаліть підкатегорії' })
      return
    }

    await onSubmit(data)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={initial ? 'Редагувати категорію' : 'Нова категорія'}
      size="md"
    >
      <form onSubmit={handleSubmit(handleSave)} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Назва"
            placeholder="Футболки"
            error={errors.name?.message}
            {...register('name', { required: 'Назва обовʼязкова' })}
          />
          <div className="flex items-end gap-2">
            <Input
              label="Slug (URL)"
              placeholder="futbolky"
              error={errors.slug?.message}
              className="w-full"
              {...register('slug', {
                required: 'Slug обовʼязковий',
                validate: value => !!slugifyCategory(value) || 'Slug має містити літери або цифри',
              })}
            />
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={generateSlug}
              title="Згенерувати slug"
              aria-label="Згенерувати slug"
              disabled={!name}
            >
              <RefreshCw size={14} />
            </Button>
          </div>
        </div>

        {!slug && name && (
          <p className="text-xs text-[var(--text-muted)]">
            Запропонований slug: <span className="font-mono">{slugifyCategory(name)}</span>
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Рівень вкладеності"
            error={errors.level?.message}
            {...register('level')}
          >
            <option value="1">1 - корінь</option>
            <option value="2">2 - категорія</option>
            <option value="3">3 - підкатегорія</option>
          </Select>

          {lvl > 1 && (
            <Select
              label="Батьківська категорія"
              error={errors.parentId?.message}
              {...register('parentId', { required: 'Оберіть батьківську категорію' })}
            >
              <option value="">- оберіть -</option>
              {possibleParents.map(c => (
                <option key={c.id} value={c.id}>{[...(c.pathNames || []), c.name].join(' / ')}</option>
              ))}
            </Select>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Порядок сортування"
            type="number"
            min="0"
            {...register('order')}
          />
          <Select label="Статус" {...register('isActive')}>
            <option value="true">Активна</option>
            <option value="false">Прихована</option>
          </Select>
        </div>

        <div className="flex justify-end gap-3 pt-2 border-t border-[var(--border)]">
          <Button type="button" variant="secondary" onClick={onClose}>Скасувати</Button>
          <Button type="submit" loading={isSubmitting}>
            {initial ? 'Зберегти зміни' : 'Створити'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
