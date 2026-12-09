// Renders an author list with the PI's name bolded.
// Shared by Home, Publications and the research pages so they stay consistent.

const PI = 'J.K. Yoo'

export default function Authors({ text }: { text: string }) {
  const parts = text.split(PI)
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && <strong className="font-bold">{PI}</strong>}
        </span>
      ))}
    </>
  )
}

export function AuthorMarks({ className = '' }: { className?: string }) {
  return <p className={`text-xs text-gray-500 ${className}`}>† Equal contribution · * Corresponding author</p>
}
