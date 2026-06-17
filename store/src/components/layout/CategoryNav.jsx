import { useEffect, useMemo, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { clsx } from 'clsx'
import { buildCategoryTree, fetchAllCategories } from '../../lib/categoriesService'
import Container from './Container'

const fallbackCategories = [
  { id: 'women', slug: 'zhinochyi', name: 'Жінкам' },
  { id: 'men', slug: 'cholovichyi', name: 'Чоловікам' },
  { id: 'kids', slug: 'dityam', name: 'Дітям' },
]

export default function CategoryNav() {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    let alive = true
    fetchAllCategories({ activeOnly: true })
      .then(data => { if (alive) setCategories(data) })
      .catch(() => { if (alive) setCategories([]) })
    return () => { alive = false }
  }, [])

  const tree = useMemo(() => {
    const built = buildCategoryTree(categories)
    return built.length >= 3 ? built.slice(0, 3) : fallbackCategories
  }, [categories])

  return (
    <nav className="sticky top-[71px] z-30 hidden border border-[#9d8064] bg-white md:block">
      <Container className="grid min-h-[51px] grid-cols-3 items-center gap-8 md:max-w-[720px]">
        {tree.map(root => (
          <NavLink
            key={root.id}
            to={`/${root.slug}`}
            className={({ isActive }) =>
              clsx(
                'justify-self-center whitespace-nowrap text-center text-[24px] font-normal leading-tight text-[#86654f] transition-opacity hover:opacity-70',
                isActive && 'border-b-2 border-[#86654f]'
              )
            }
          >
            {root.name}
          </NavLink>
        ))}
      </Container>
    </nav>
  )
}
