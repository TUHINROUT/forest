import { features } from '../data/content.js'
export default function Features() {
  return (
    <section className="features">
      {features.map(([i, t, s]) => (
        <div key={t} className="feature"><span className="ico">{i}</span><b>{t}</b><small>{s}</small></div>))}
    </section>)
}
