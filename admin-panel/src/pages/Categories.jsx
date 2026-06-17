import { useState } from 'react'
import { Plus, Tag } from 'lucide-react'
import { useCategories } from '../hooks/useCategories'
import { useToast } from '../hooks/useToast'
import CategoryTree from '../components/categories/CategoryTree'
import CategoryForm from '../components/categories/CategoryForm'
import { Button, ConfirmDialog, EmptyState, Spinner } from '../components/ui'

function countDescendants(category) {
  if (!category?.children?.length) return 0
  return category.children.reduce((total, child) => total + 1 + countDescendants(child), 0)
}

export default function Categories() {
  const { categories, tree, loading, error, create, update, remove } = useCategories()
  const toast = useToast()

  const [formOpen, setFormOpen] = useState(false)
  const [editTarget, setEditTarget] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  function openCreate(parentCategory) {
    setEditTarget(parentCategory
      ? { parentId: parentCategory.id, level: parentCategory.level + 1 }
      : null
    )
    setFormOpen(true)
  }

  function openEdit(category) {
    setEditTarget(category)
    setFormOpen(true)
  }

  async function handleSubmit(data) {
    try {
      if (editTarget?.id) {
        await update(editTarget.id, data)
        toast('Категорію оновлено')
      } else {
        await create(data)
        toast('Категорію створено')
      }
    } catch (e) {
      toast(e.message, 'error')
      throw e
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await remove(deleteTarget.id)
      toast(`Категорію "${deleteTarget.name}" видалено`)
    } catch (e) {
      toast(e.message, 'error')
    } finally {
      setDeleting(false)
      setDeleteTarget(null)
    }
  }

  const descendantCount = countDescendants(deleteTarget)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-5xl text-[var(--text)] leading-none">Категорії</h1>
          <p className="text-[var(--text-muted)] mt-1 text-sm">
            {categories.length} {categories.length === 1 ? 'категорія' : 'категорій'}
          </p>
        </div>
        <Button onClick={() => openCreate(null)}>
          <Plus size={16} />
          Нова категорія
        </Button>
      </div>

      <div className="flex items-center gap-4 text-xs text-[var(--text-muted)]">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-[var(--accent)]/30 border border-[var(--accent)]" />
          Рів. 1 - корінь
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-yellow-500/10 border border-yellow-500/30" />
          Рів. 2 - категорія
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-[var(--surface)] border border-[var(--border)]" />
          Рів. 3 - підкатегорія
        </span>
      </div>

      {error ? (
        <div className="py-10 text-center text-sm text-[var(--danger)]">{error}</div>
      ) : loading ? (
        <div className="flex items-center justify-center py-20">
          <Spinner size={32} />
        </div>
      ) : tree.length === 0 ? (
        <EmptyState
          icon={Tag}
          title="Категорій ще немає"
          description="Почніть зі створення категорії першого рівня"
          action={
            <Button onClick={() => openCreate(null)}>
              <Plus size={16} />
              Створити першу категорію
            </Button>
          }
        />
      ) : (
        <CategoryTree
          tree={tree}
          onEdit={openEdit}
          onDelete={setDeleteTarget}
          onAddChild={openCreate}
        />
      )}

      <CategoryForm
        open={formOpen}
        onClose={() => { setFormOpen(false); setEditTarget(null) }}
        onSubmit={handleSubmit}
        initial={editTarget?.id ? editTarget : null}
        defaultValues={editTarget}
        categories={categories}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title={`Видалити "${deleteTarget?.name}"?`}
        message={descendantCount > 0
          ? `Буде видалено цю категорію та всі вкладені категорії (${descendantCount}). Видалення заблокується, якщо до них привʼязані товари.`
          : 'Видалення заблокується, якщо до цієї категорії привʼязані товари.'
        }
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
