import { FoodSearchResult } from '../types'

export async function searchFoods(query: string): Promise<FoodSearchResult[]> {
  if (!query.trim()) return []

  const url = new URL('https://world.openfoodfacts.org/cgi/search.pl')
  url.searchParams.set('search_terms', query.trim())
  url.searchParams.set('search_simple', '1')
  url.searchParams.set('action', 'process')
  url.searchParams.set('json', '1')
  url.searchParams.set('page_size', '12')
  url.searchParams.set('fields', 'code,product_name,brands,serving_size,nutriments')

  const response = await fetch(url.toString())
  if (!response.ok) throw new Error('Failed to search foods')

  const data = await response.json()
  const products: any[] = data.products || []

  return products
    .filter((p) => {
      const n = p.nutriments || {}
      const kcal =
        n['energy-kcal_serving'] ?? n['energy-kcal_100g'] ?? n['energy-kcal']
      return p.product_name && typeof kcal === 'number' && kcal > 0
    })
    .map((p) => {
      const n = p.nutriments || {}
      const kcal = Math.round(
        n['energy-kcal_serving'] ?? n['energy-kcal_100g'] ?? n['energy-kcal'] ?? 0
      )
      return {
        code: p.code || String(Math.random()),
        name: p.product_name || 'Unknown',
        brand: p.brands || '',
        calories: kcal,
        servingSize: p.serving_size || 'per 100g',
      }
    })
    .slice(0, 10)
}

export async function lookupByBarcode(barcode: string): Promise<FoodSearchResult | null> {
  const response = await fetch(
    `https://world.openfoodfacts.org/api/v0/product/${barcode}.json?fields=product_name,brands,serving_size,nutriments`
  )
  if (!response.ok) throw new Error('Failed to fetch product')

  const data = await response.json()
  if (data.status !== 1 || !data.product) return null

  const p = data.product
  const n = p.nutriments || {}
  const kcal = Math.round(
    n['energy-kcal_serving'] ?? n['energy-kcal_100g'] ?? n['energy-kcal'] ?? 0
  )

  if (!p.product_name || kcal === 0) return null

  return {
    code: barcode,
    name: p.product_name,
    brand: p.brands || '',
    calories: kcal,
    servingSize: p.serving_size || 'per 100g',
  }
}
