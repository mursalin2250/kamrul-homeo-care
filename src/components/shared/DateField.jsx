// Native date picker that still shows its label while empty.
const today = () => {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export default function DateField({ label, className }) {
  return (
    <label className="date-field">
      <input
        type="date"
        name="date"
        min={today()}
        required
        aria-label={label}
        className={`${className} date-field-input w-input`}
        onClick={(e) => { try { e.currentTarget.showPicker?.() } catch { /* typing still works */ } }}
      />
      <span className="date-field-label" aria-hidden="true">{label}</span>
    </label>
  )
}
