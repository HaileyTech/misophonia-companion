import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, Info, MessagesSquare, NotebookPen, Plus } from 'lucide-react'
import JournalEntryCard from '../../components/journal/JournalEntryCard'
import { filterAndSortEntries } from '../../utils/journalStorage'

const selectClass = 'min-h-12 w-full cursor-pointer appearance-none rounded-xl border border-secondary bg-white py-3 pl-4 pr-11 text-base transition-colors duration-200 hover:border-secondary focus:border-sage'

function JournalSelect({ label, value, onChange, children, selectRef }) {
  return (
    <div className="relative min-w-0">
      <select ref={selectRef} aria-label={label} value={value} onChange={(event) => onChange(event.target.value)} className={selectClass}>
        {children}
      </select>
      <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
    </div>
  )
}

function AddEntryLink({ children }) {
  return (
    <Link to="/journal/new" className="inline-flex min-h-12 w-fit max-w-full items-center justify-center gap-2 rounded-full bg-sage px-4 py-3 text-center sm:px-6 text-base font-semibold text-white hover:bg-sage-dark transition-colors duration-200 motion-safe:transition-all motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 hover:shadow-md active:shadow-none">
      <Plus size={17} aria-hidden="true" className="shrink-0" />{children}
    </Link>
  )
}

function JournalList({ entries, storageError }) {
  const filterRef = useRef(null)
  const [filter, setFilter] = useState('all')
  const [filterValue, setFilterValue] = useState('')
  const [sort, setSort] = useState('newest')

  const situations = [...new Map(entries.filter((entry) => entry.situation).map((entry) => [entry.situation.toLowerCase(), entry.situation])).values()].sort((a, b) => a.localeCompare(b))
  const visibleEntries = filterAndSortEntries(entries, filter, filterValue, sort)

  function changeFilter(value) {
    setFilter(value)
    setFilterValue('')
  }

  function clearFilter() {
    filterRef.current?.focus()
    changeFilter('all')
  }

  return (
    <div className="page-container py-8 sm:py-10">
      <h1 className="mb-3 text-3xl font-bold sm:text-4xl">My Journal</h1>
      <p className="text-base leading-relaxed sm:text-lg">Record what you're experiencing, reflect on what helps, and look back on your entries whenever you need to.</p>
      <section className="mt-9" aria-labelledby="journal-entries-heading">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <h2 id="journal-entries-heading" className="text-2xl font-bold">Journal entries</h2>
            {entries.length > 0 && <span className="rounded-full bg-pale-sage px-3 py-1 text-xs text-sage">{entries.length} {entries.length === 1 ? 'entry' : 'entries'}</span>}
          </div>
          <div className="flex max-w-full flex-col items-start gap-1 sm:items-end">
            <Link to="/journal/conversation" aria-describedby="conversation-preview-note" className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-full border border-sage bg-pale-sage px-4 py-3 text-center font-semibold text-sage transition-colors duration-200 hover:bg-soft-sage sm:px-6">
              <MessagesSquare size={19} aria-hidden="true" className="shrink-0" />
              AI-assisted journaling
              <ArrowRight size={17} aria-hidden="true" className="shrink-0" />
            </Link>
            <p id="conversation-preview-note" className="text-xs text-secondary">Coming later · Preview the concept</p>
          </div>
        </div>
        {storageError ? (
          <p role="alert" className="rounded-xl border border-secondary/40 bg-white p-5 text-sm leading-relaxed">{storageError}</p>
        ) : entries.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-secondary/50 bg-white px-4 py-10 sm:px-6 text-center sm:py-12">
            <div className="mb-5 flex size-20 items-center justify-center rounded-full bg-soft-sage text-sage"><NotebookPen size={40} strokeWidth={1.6} aria-hidden="true" /></div>
            <h3 className="mb-3 text-xl font-bold sm:text-2xl">Your journal starts here</h3>
            <p className="mb-6 max-w-2xl leading-relaxed">You haven't created any entries yet. Whenever you're ready, you can write about an experience, reflect on how you felt, or record something that helped.</p>
            <AddEntryLink>Create your first entry</AddEntryLink>
          </div>
        ) : (
          <>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
              <div className="grid min-w-0 flex-1 basis-full grid-cols-1 gap-3 sm:grid-cols-2 lg:max-w-2xl lg:basis-auto">
                <JournalSelect selectRef={filterRef} label="Filter journal entries" value={filter} onChange={changeFilter}>
                  <option value="all">Filter: All entries</option>
                  <option value="date">Filter: Date</option>
                  <option value="situation">Filter: Situation</option>
                  <option value="intensity">Filter: Intensity</option>
                </JournalSelect>
                <JournalSelect label="Sort journal entries" value={sort} onChange={setSort}>
                  <option value="newest">Sort: Newest first</option>
                  <option value="oldest">Sort: Oldest first</option>
                  <option value="highest">Sort: Highest intensity</option>
                  <option value="lowest">Sort: Lowest intensity</option>
                </JournalSelect>
              </div>
              <AddEntryLink>Add Entry</AddEntryLink>
            </div>
            {filter !== 'all' && (
              <div className="mb-4 flex flex-wrap items-end gap-3 rounded-xl bg-pale-sage p-4">
                <div className="min-w-0 w-full max-w-xs">
                  {filter === 'date' && <><label htmlFor="filter-date" className="mb-2 block text-sm font-medium">Choose a date</label><input id="filter-date" type="date" value={filterValue} onChange={(event) => setFilterValue(event.target.value)} className="min-h-12 w-full min-w-0 rounded-xl border border-secondary bg-white px-4 py-3 text-base transition-colors duration-200 hover:border-secondary focus:border-sage" /></>}
                  {filter === 'situation' && <><p className="mb-2 text-sm font-medium">Choose a situation</p><JournalSelect label="Choose a situation" value={filterValue} onChange={setFilterValue}><option value="">All situations</option>{situations.map((situation) => <option key={situation} value={situation}>{situation}</option>)}</JournalSelect></>}
                  {filter === 'intensity' && <><p className="mb-2 text-sm font-medium">Choose an intensity</p><JournalSelect label="Choose an intensity" value={filterValue} onChange={setFilterValue}><option value="">All intensities</option>{[1, 2, 3, 4, 5].map((number) => <option key={number} value={number}>{number} out of 5</option>)}<option value="unrated">Not rated</option></JournalSelect></>}
                </div>
                <button type="button" onClick={clearFilter} className="min-h-11 rounded-lg px-3 py-2 text-sm font-semibold text-sage underline-offset-4 transition-colors duration-200 hover:text-sage-dark hover:underline">Clear filter</button>
                <p aria-hidden="true" className="w-full text-sm text-secondary">Showing {visibleEntries.length} of {entries.length} entries</p>
              </div>
            )}
            <p role="status" aria-atomic="true" className="sr-only">
              Showing {visibleEntries.length} of {entries.length} entries
            </p>
            {visibleEntries.length > 0 ? (
              <div className="space-y-4">{visibleEntries.map((entry) => <JournalEntryCard key={entry.id} entry={entry} />)}</div>
            ) : (
              <div className="rounded-2xl border border-secondary/40 bg-white p-8 text-center">
                <h3 className="text-lg font-bold">No matching entries</h3>
                <p className="mt-2 text-sm">Try changing or clearing your filter to see other entries.</p>
                <button type="button" onClick={clearFilter} className="mt-3 min-h-11 rounded-sm py-2 font-semibold text-sage underline-offset-4 transition-colors duration-200 hover:text-sage-dark hover:underline">Show all entries</button>
              </div>
            )}
          </>
        )}
        <div className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-secondary">
          <Info size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p>Your entries are stored in this browser. <Link to="/privacy" className="rounded-sm font-medium text-sage underline underline-offset-2 transition-colors duration-200 hover:text-sage-dark">Learn more about privacy.</Link></p>
        </div>
      </section>
    </div>
  )
}

export default JournalList
