export default function SearchBar({ value, onChange }) {
  return (
    <input
      placeholder="Search Projects"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
