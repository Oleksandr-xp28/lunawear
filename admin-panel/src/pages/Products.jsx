import { useEffect, useMemo, useState } from 'react'
import { Plus, Search } from 'lucide-react'
import { useProducts } from '../hooks/useProducts'
import { useCategories } from '../hooks/useCategories'
import { useToast } from '../hooks/useToast'
import ProductsTable from '../components/products/ProductsTable'
import ProductForm from '../components/products/ProductForm'
import { Button, ConfirmDialog, Spinner, Select } from '../components/ui'
import { fetchProductById } from '../lib/productsService'

export default function Products() {
  const { products, loading, error, hasMore, load, loadMore, create, update, remove } = useProducts()
  const { categories } = useCategories()
  const toast = useToast()

  const [formOpen, setFormOpen] = useState(false)
  const [editTarget, setEditTarget] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [filterCategory, setFilterCategory] = useState('')
  const [search, setSearch] = useState('')

  const queryOptions = useMemo(() => ({
    categoryId: filterCategory || undefined,
    search: search.trim() || undefined,
  }), [filterCategory, search])

  useEffect(() => {
    const timer = setTimeout(() => load(queryOptions), 250)
    return () => clearTimeout(timer)
  }, [queryOptions, load])

  async function openEdit(product) {
    const full = await fetchProductById(product.id)
    if (full?.variants) {
      full.variants = full.variants.map(v => ({
        ...v,
        images: (v.images || []).map(url => ({ url, file: null }))
      }))
    }
    setEditTarget(full)
    setFormOpen(true)
  }

  async function handleSubmit(data, variants, id) {
    try {
      if (editTarget) {
        await update(id, data, variants)
        toast('Товар оновлено')
      } else {
        await create(data, variants, id)
        toast('Товар створено')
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
      toast(`Товар "${deleteTarget.name}" видалено`)
    } catch (e) {
      toast(e.message, 'error')
    } finally {
      setDeleting(false)
      setDeleteTarget(null)
    }
  }

  const categoryOptions = [...categories].sort((a, b) => (a.level ?? 0) - (b.level ?? 0) || (a.order ?? 0) - (b.order ?? 0))

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-5xl text-[var(--text)] leading-none">Товари</h1>
          <p className="text-[var(--text-muted)] mt-1 text-sm">
            {products.length} товарів
          </p>
        </div>
        <Button onClick={() => { setEditTarget(null); setFormOpen(true) }}>
          <Plus size={16} />
          Новий товар
        </Button>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Пошук за назвою або slug..."
            className="bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] pl-8 pr-4 py-2 text-sm outline-none focus:border-[var(--accent)] transition-colors w-64"
          />
        </div>

        <Select
          value={filterCategory}
          onChange={e => setFilterCategory(e.target.value)}
          className="py-2 text-sm"
        >
          <option value="">Усі категорії</option>
          {categoryOptions.map(c => (
            <option key={c.id} value={c.id}>
              {[...(c.pathNames || []), c.name].join(' / ')}
            </option>
          ))}
        </Select>
      </div>

      {error ? (
        <div className="py-10 text-center text-sm text-[var(--danger)]">
          Error loading products: {error}
        </div>
      ) : loading && products.length === 0 ? (
        <div className="flex items-center justify-center py-20">
          <Spinner size={32} />
        </div>
      ) : (
        <>
          <ProductsTable
            products={products}
            onEdit={openEdit}
            onDelete={setDeleteTarget}
          />

          {hasMore && (
            <div className="flex justify-center pt-2">
              <Button variant="secondary" onClick={() => loadMore()} loading={loading}>
                Завантажити ще
              </Button>
            </div>
          )}
        </>
      )}

      <ProductForm
        open={formOpen}
        onClose={() => { setFormOpen(false); setEditTarget(null) }}
        onSubmit={handleSubmit}
        initial={editTarget}
        categories={categories}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title={`Видалити "${deleteTarget?.name}"?`}
        message="Буде видалено товар та всі його варіанти. Цю дію не можна скасувати."
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
