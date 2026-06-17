import { useState } from 'react'
import { ChevronRight, Pencil, Trash2, Plus } from 'lucide-react'
import { Badge } from '../ui'
import { clsx } from 'clsx'

function CategoryRow({ node, depth = 0, onEdit, onDelete, onAddChild }) {
  const [expanded, setExpanded] = useState(true)
  const hasChildren = node.children && node.children.length > 0

  return (
    <div>
      <div
        className={clsx(
          'flex items-center gap-2 py-2.5 px-3 border-b border-[var(--border)] group',
          'hover:bg-[var(--surface)] transition-colors'
        )}
        style={{ paddingLeft: `${depth * 24 + 12}px` }}
      >
        <button
          type="button"
          onClick={() => setExpanded(e => !e)}
          className={clsx(
            'w-5 h-5 flex items-center justify-center text-[var(--text-muted)] transition-transform shrink-0',
            hasChildren ? 'visible' : 'invisible',
            expanded && 'rotate-90'
          )}
          aria-label={expanded ? 'Згорнути категорію' : 'Розгорнути категорію'}
          title={expanded ? 'Згорнути' : 'Розгорнути'}
        >
          <ChevronRight size={14} />
        </button>

        <span className="flex-1 min-w-0 text-sm text-[var(--text)] font-medium truncate">{node.name}</span>
        <span className="text-xs text-[var(--text-muted)] font-mono hidden sm:block w-28 text-right truncate">/{node.slug}</span>

        <Badge color={node.level === 1 ? 'accent' : node.level === 2 ? 'yellow' : 'default'}>
          Рів. {node.level}
        </Badge>

        <Badge color={node.isActive ? 'green' : 'red'}>
          {node.isActive ? 'Активна' : 'Прихована'}
        </Badge>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
          {node.level < 3 && (
            <button
              type="button"
              onClick={() => onAddChild(node)}
              className="p-1.5 text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
              title="Додати підкатегорію"
              aria-label={`Додати підкатегорію до ${node.name}`}
            >
              <Plus size={14} />
            </button>
          )}
          <button
            type="button"
            onClick={() => onEdit(node)}
            className="p-1.5 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
            title="Редагувати"
            aria-label={`Редагувати ${node.name}`}
          >
            <Pencil size={14} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(node)}
            className="p-1.5 text-[var(--text-muted)] hover:text-[var(--danger)] transition-colors"
            title="Видалити"
            aria-label={`Видалити ${node.name}`}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {expanded && hasChildren && node.children.map(child => (
        <CategoryRow
          key={child.id}
          node={child}
          depth={depth + 1}
          onEdit={onEdit}
          onDelete={onDelete}
          onAddChild={onAddChild}
        />
      ))}
    </div>
  )
}

export default function CategoryTree({ tree, onEdit, onDelete, onAddChild }) {
  if (!tree.length) return null
  return (
    <div className="border border-[var(--border)]">
      <div className="flex items-center gap-2 px-3 py-2 bg-[var(--surface)] border-b border-[var(--border)]">
        <span className="w-5 shrink-0" />
        <span className="flex-1 text-[10px] font-medium text-[var(--text-muted)] uppercase tracking-widest">Назва</span>
        <span className="text-[10px] font-medium text-[var(--text-muted)] uppercase tracking-widest hidden sm:block w-28 text-right mr-2">Slug</span>
        <span className="w-14" />
        <span className="w-16" />
        <span className="w-20" />
      </div>
      {tree.map(node => (
        <CategoryRow
          key={node.id}
          node={node}
          onEdit={onEdit}
          onDelete={onDelete}
          onAddChild={onAddChild}
        />
      ))}
    </div>
  )
}
