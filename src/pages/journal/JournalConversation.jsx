import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUp, Info, MessagesSquare, Mic } from 'lucide-react'

// Fictional example conversation for the preview page. This is not a real conversation and is not saved or collected in any way.
const exampleMessages = [
  { speaker: 'assistant', text: "Would you like to tell me about something you experienced today? You can share as much or as little as you'd like." },
  { speaker: 'user', text: "I was studying at the library when someone kept clicking their pen. I was getting frustrated and couldn't concentrate, so I put on my headphones." },
  { speaker: 'assistant', text: "Did wearing your headphones help you concentrate? You can skip this question if you'd prefer." },
  { speaker: 'user', text: 'Yes, it helped me focus again.' },
  { speaker: 'assistant', text: "Would you like to organize what you've shared into a journal entry? You'd be able to review and edit it before saving." },
]

function JournalConversation() {
  return (
    <div className="page-container py-8 sm:py-10">
      <Link to="/journal" className="group mb-5 inline-flex min-h-11 items-center gap-2 rounded-sm py-2 font-semibold text-sage underline-offset-4 transition-colors duration-200 hover:text-sage-dark hover:underline">
        <ArrowLeft size={19} aria-hidden="true" className="shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-x-1.5" />
        Back to journal
      </Link>
      <h1 className="mb-3 text-3xl font-bold sm:text-4xl">Conversational Journaling</h1>
      <p className="leading-relaxed sm:text-lg">A different way to reflect on your experiences. The planned assistant would help you organize your thoughts into a journal entry through text or voice.</p>
      <aside aria-labelledby="conversation-preview-heading" className="mt-6 flex items-start gap-3 rounded-xl bg-warm-sand p-4 sm:p-5">
        <Info size={20} aria-hidden="true" className="mt-0.5 shrink-0" />
        <div>
          <h2 id="conversation-preview-heading" className="mb-1 font-bold">Future feature preview</h2>
          <p className="text-sm leading-relaxed">This is a fictional example of a planned feature. AI responses, voice input, and journal draft creation are not available yet.</p>
        </div>
      </aside>
      <section aria-labelledby="example-conversation-heading" className="mt-6 rounded-2xl border border-secondary/50 bg-white p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-3 border-b border-secondary/40 pb-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-pale-sage text-sage">
            <MessagesSquare size={24} aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 id="example-conversation-heading" className="text-xl font-bold">Journal Assistant</h2>
            <p className="text-sm text-secondary">Example conversation</p>
          </div>
          <span className="rounded-full bg-warm-sand px-3 py-1 text-sm">Preview</span>
        </div>
        <ol className="space-y-5 py-6" aria-label="Fictional example conversation">
          {exampleMessages.map((message, index) => (
            <li key={index} className={`flex ${message.speaker === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className="max-w-full sm:max-w-[80%]">
                <p className={`mb-1.5 text-sm font-medium text-secondary ${message.speaker === 'user' ? 'text-right' : ''}`}>{message.speaker === 'user' ? 'You (example)' : 'Journal Assistant'}</p>
                <p className={`rounded-2xl px-4 py-3 leading-relaxed break-words ${message.speaker === 'user' ? 'bg-sage text-white' : 'bg-pale-sage text-charcoal'}`}>{message.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="border-t border-secondary/40 pt-4">
          <div className="rounded-xl border border-secondary/50 bg-background p-3">
            <label htmlFor="conversation-example-input" className="sr-only">Example message input (unavailable in preview)</label>
            <textarea id="conversation-example-input" disabled rows={2} placeholder="Share your thoughts here…" className="w-full resize-none bg-transparent p-1 text-secondary placeholder:text-secondary disabled:cursor-not-allowed" />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-secondary">Input unavailable in preview</p>
              <div className="flex gap-2">
                <button type="button" disabled aria-label="Voice input (coming later)" className="inline-flex size-11 items-center justify-center rounded-full border border-secondary/50 text-secondary disabled:cursor-not-allowed"><Mic size={19} aria-hidden="true" /></button>
                <button type="button" disabled aria-label="Send message (coming later)" className="inline-flex size-11 items-center justify-center rounded-full bg-soft-sage text-secondary disabled:cursor-not-allowed"><ArrowUp size={19} aria-hidden="true" /></button>
              </div>
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button type="button" disabled className="min-h-12 w-full rounded-full bg-soft-sage px-6 py-3 font-semibold text-secondary disabled:cursor-not-allowed sm:w-auto">Create journal draft (coming later)</button>
          </div>
        </div>
      </section>
      <p className="mt-4 text-sm leading-relaxed text-secondary">The planned assistant would support personal reflection, not provide clinical advice, diagnosis, or treatment.</p>
      <Link to="/journal/new" className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-sage px-6 py-3 text-center font-semibold text-white transition-colors duration-200 hover:bg-sage-dark sm:w-auto">Write a journal entry</Link>
    </div>
  )
}

export default JournalConversation
