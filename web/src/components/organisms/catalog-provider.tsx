'use client'

import { createContext, useContext, useMemo, type FC, type ReactNode } from 'react'
import { toPriceCatalog, type Catalog } from '@/domain/catalog'
import type { PriceCatalog } from '@/domain/pricing'

type CatalogContextValue = { catalog: Catalog; priceCatalog: PriceCatalog }

const CatalogContext = createContext<CatalogContextValue | null>(null)

export const CatalogProvider: FC<{ catalog: Catalog; children: ReactNode }> = ({ catalog, children }) => {
  const value = useMemo(() => ({ catalog, priceCatalog: toPriceCatalog(catalog) }), [catalog])
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
}

export const useCatalog = () => {
  const value = useContext(CatalogContext)
  if (!value) throw new Error('useCatalog must be used inside <CatalogProvider>')
  return value
}
