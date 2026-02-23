import { useState, useEffect, useRef, useCallback } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X, Search, Loader2, UtensilsCrossed, Scan } from 'lucide-react'
import { useZxing } from 'react-zxing'
import { useModal } from '../contexts/ModalContext'
import { useMeals } from '../hooks/useMeals'
import { searchFoods, lookupByBarcode } from '../lib/openFoodFacts'
import { getTodayString } from '../lib/utils'
import { MealCategory, FoodSearchResult } from '../types'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'

const CATEGORIES: MealCategory[] = ['Breakfast', 'Lunch', 'Dinner', 'Snacks']

// Isolated component so the camera stream starts/stops cleanly on mount/unmount
function BarcodeScanner({
  onScan,
  onClose,
}: {
  onScan: (barcode: string) => void
  onClose: () => void
}) {
  const firedRef = useRef(false)

  const { ref } = useZxing({
    onResult(result) {
      if (firedRef.current) return
      firedRef.current = true
      onScan(result.getText())
    },
    constraints: { video: { facingMode: { ideal: 'environment' } } },
    timeBetweenDecodingAttempts: 400,
  })

  return (
    <div className="relative rounded-2xl overflow-hidden bg-black">
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <video ref={ref} className="w-full aspect-video object-cover" autoPlay muted playsInline />

      {/* Scan guide overlay */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-3/5 h-20 border-2 border-sage rounded-xl opacity-90" />
      </div>

      {/* Corner accents */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-3/5 h-20 relative">
          <div className="absolute top-0 left-0 w-5 h-5 border-t-4 border-l-4 border-sage rounded-tl-md" />
          <div className="absolute top-0 right-0 w-5 h-5 border-t-4 border-r-4 border-sage rounded-tr-md" />
          <div className="absolute bottom-0 left-0 w-5 h-5 border-b-4 border-l-4 border-sage rounded-bl-md" />
          <div className="absolute bottom-0 right-0 w-5 h-5 border-b-4 border-r-4 border-sage rounded-br-md" />
        </div>
      </div>

      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-3 right-3 w-9 h-9 bg-black/60 rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-colors"
      >
        <X size={16} />
      </button>

      <p className="absolute bottom-3 left-0 right-0 text-center text-white text-sm font-dm-sans opacity-80">
        Align the barcode within the frame
      </p>
    </div>
  )
}

export function FoodSearchModal() {
  const { isOpen, defaultCategory, closeModal } = useModal()
  const { addMeal } = useMeals()

  // Search state
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<FoodSearchResult[]>([])
  const [searching, setSearching] = useState(false)
  const [searchError, setSearchError] = useState<string | null>(null)

  // Barcode state
  const [showScanner, setShowScanner] = useState(false)
  const [barcodeLoading, setBarcodeLoading] = useState(false)
  const [barcodeError, setBarcodeError] = useState<string | null>(null)

  // Form state
  const [name, setName] = useState('')
  const [calories, setCalories] = useState('')
  const [category, setCategory] = useState<MealCategory>(defaultCategory ?? 'Breakfast')
  const [date, setDate] = useState(getTodayString())
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Reset everything when modal opens
  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setResults([])
      setName('')
      setCalories('')
      setCategory(defaultCategory ?? 'Breakfast')
      setDate(getTodayString())
      setSubmitError(null)
      setSearchError(null)
      setBarcodeError(null)
      setShowScanner(false)
      setBarcodeLoading(false)
    }
  }, [isOpen, defaultCategory])

  // Debounced text search
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    if (!query.trim()) {
      setResults([])
      setSearching(false)
      return
    }
    setSearching(true)
    debounceRef.current = setTimeout(async () => {
      try {
        setSearchError(null)
        const res = await searchFoods(query)
        setResults(res)
      } catch {
        setSearchError('Search failed. Check your connection.')
      } finally {
        setSearching(false)
      }
    }, 500)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [query])

  const selectFood = useCallback((food: FoodSearchResult) => {
    setName(food.name)
    setCalories(String(food.calories))
    setBarcodeError(null)
  }, [])

  const handleBarcodeDetected = async (barcode: string) => {
    setShowScanner(false)
    setBarcodeLoading(true)
    setBarcodeError(null)
    try {
      const product = await lookupByBarcode(barcode)
      if (product) {
        selectFood(product)
      } else {
        setBarcodeError(`No product found for barcode ${barcode}. Try searching manually.`)
      }
    } catch {
      setBarcodeError('Could not fetch product. Check your connection and try again.')
    } finally {
      setBarcodeLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !calories) return
    const cal = parseInt(calories, 10)
    if (isNaN(cal) || cal <= 0) {
      setSubmitError('Enter a valid calorie count.')
      return
    }
    setSubmitting(true)
    setSubmitError(null)
    try {
      await addMeal({ name: name.trim(), calories: cal, category, date })
      closeModal()
    } catch (err: any) {
      setSubmitError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => { if (!open) closeModal() }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl shadow-card-lg flex flex-col max-h-[92vh] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
          style={{ width: 'calc(100vw - 2rem)', maxWidth: '38rem' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-8 pt-8 pb-5 border-b border-champagne-dark shrink-0">
            <Dialog.Title className="font-playfair text-2xl font-bold text-hunter">
              Log a Meal
            </Dialog.Title>
            <Dialog.Close asChild>
              <button className="w-9 h-9 rounded-full flex items-center justify-center text-gray-400 hover:bg-champagne hover:text-hunter transition-colors">
                <X size={20} />
              </button>
            </Dialog.Close>
          </div>

          <div className="flex-1 overflow-y-auto px-8 py-6 flex flex-col gap-6">
            {/* Search section */}
            <div>
              {/* Label row with Scan button */}
              <div className="flex items-center justify-between mb-3">
                <Label className="text-base">Search food database</Label>
                <button
                  type="button"
                  onClick={() => {
                    setBarcodeError(null)
                    setShowScanner((v) => !v)
                  }}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-dm-sans font-medium transition-all border-2 ${
                    showScanner
                      ? 'bg-hunter text-white border-hunter'
                      : 'border-sage text-sage hover:bg-sage hover:text-white'
                  }`}
                >
                  <Scan size={14} />
                  {showScanner ? 'Close Camera' : 'Scan Barcode'}
                </button>
              </div>

              {/* Camera view */}
              {showScanner && (
                <div className="mb-4">
                  <BarcodeScanner
                    onScan={handleBarcodeDetected}
                    onClose={() => setShowScanner(false)}
                  />
                </div>
              )}

              {/* Barcode loading */}
              {barcodeLoading && (
                <div className="flex items-center justify-center gap-3 py-5 bg-champagne rounded-2xl mb-4">
                  <Loader2 size={20} className="animate-spin text-sage" />
                  <span className="text-base font-dm-sans text-hunter font-medium">
                    Looking up barcode…
                  </span>
                </div>
              )}

              {/* Barcode error */}
              {barcodeError && (
                <div className="rounded-2xl bg-red-50 border border-red-200 px-5 py-4 mb-4">
                  <p className="text-base text-brick font-dm-sans">{barcodeError}</p>
                </div>
              )}

              {/* Text search — hidden while scanner is open */}
              {!showScanner && (
                <>
                  <div className="relative">
                    <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <Input
                      placeholder="e.g. Greek yogurt, banana…"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      className="pl-12"
                    />
                    {searching && (
                      <Loader2 size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-sage animate-spin" />
                    )}
                  </div>

                  {searchError && (
                    <p className="text-base text-brick mt-2 font-dm-sans">{searchError}</p>
                  )}

                  {/* Search results */}
                  {results.length > 0 && (
                    <ul className="mt-3 border border-champagne-dark rounded-2xl overflow-hidden divide-y divide-champagne-dark max-h-56 overflow-y-auto">
                      {results.map((food) => (
                        <li key={food.code}>
                          <button
                            type="button"
                            onClick={() => selectFood(food)}
                            className="w-full flex items-center justify-between px-5 py-4 hover:bg-champagne transition-colors text-left"
                          >
                            <div className="flex-1 min-w-0 mr-3">
                              <p className="text-base font-medium font-dm-sans text-hunter truncate">
                                {food.name}
                              </p>
                              {food.brand && (
                                <p className="text-sm text-gray-400 font-dm-sans truncate">{food.brand}</p>
                              )}
                              <p className="text-sm text-gray-400 font-dm-sans">{food.servingSize}</p>
                            </div>
                            <span className="shrink-0 text-base font-semibold font-dm-sans text-sage">
                              {food.calories} kcal
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}

                  {query && !searching && results.length === 0 && !searchError && (
                    <div className="mt-3 flex items-center gap-2 text-base text-gray-400 font-dm-sans py-2">
                      <UtensilsCrossed size={16} />
                      No results — try a different term or enter manually below.
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-champagne-dark" />
              <span className="text-sm text-gray-400 font-dm-sans uppercase tracking-wide">
                {name ? 'confirm & log' : 'manual entry'}
              </span>
              <div className="flex-1 h-px bg-champagne-dark" />
            </div>

            {/* Log form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <Label htmlFor="meal-name" className="mb-2 block text-base">Food name</Label>
                <Input
                  id="meal-name"
                  placeholder="e.g. Chicken salad"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="meal-calories" className="mb-2 block text-base">Calories (kcal)</Label>
                  <Input
                    id="meal-calories"
                    type="number"
                    min="1"
                    placeholder="e.g. 350"
                    value={calories}
                    onChange={(e) => setCalories(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="meal-date" className="mb-2 block text-base">Date</Label>
                  <Input
                    id="meal-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="mb-3 block text-base">Category</Label>
                <div className="flex gap-2 flex-wrap">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`px-5 py-2.5 rounded-full text-base font-dm-sans font-medium transition-all border-2 ${
                        category === cat
                          ? 'bg-sage text-white border-sage shadow-btn'
                          : 'bg-white text-hunter border-champagne-dark hover:border-sage'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {submitError && (
                <p className="text-base text-brick font-dm-sans">{submitError}</p>
              )}

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={submitting || !name.trim() || !calories}
              >
                {submitting ? (
                  <><Loader2 size={16} className="animate-spin" /> Logging…</>
                ) : (
                  'Log Meal'
                )}
              </Button>
            </form>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
