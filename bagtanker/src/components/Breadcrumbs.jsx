export function Breadcrumbs({ current, parent = 'Forside' }) {
  return <p className="breadcrumbs">
    Du er her: <a href="#/">{parent}</a> / <span>{current}</span>
  </p>
}
