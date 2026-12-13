export default function Tabs({ items, value, onChange, label = 'View options' }) {
  return <div className="tabs" role="tablist" aria-label={label}>
    {items.map(item => <button type="button" role="tab" aria-selected={value === item.value} className={value === item.value ? 'tab active' : 'tab'} key={item.value} onClick={() => onChange(item.value)}>{item.label}</button>)}
  </div>;
}
