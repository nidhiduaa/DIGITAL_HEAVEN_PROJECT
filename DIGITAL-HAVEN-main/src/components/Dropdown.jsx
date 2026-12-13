export default function Dropdown({ label, value, options, onChange }) {
  return <label className="dropdown-field"><span>{label}</span><select aria-label={label} value={value} onChange={event => onChange(event.target.value)}>{options.map(option => <option key={option}>{option}</option>)}</select></label>;
}
