import { Link } from "react-router-dom"
import { useSiteLocale } from "../context/SiteLocaleContext"
import { GEOMUSICA_LAUNCH as launch } from "../data/geomusicaLaunch"

export function GeoMusicaLaunch({ entry = false }: { entry?: boolean }) {
  const { locale } = useSiteLocale()
  const copy = launch[locale]
  const Title = entry ? "h1" : "h2"
  return (
    <article className="geomusica-launch" aria-labelledby="geomusica-launch-title">
      <time dateTime={launch.date}>{copy.date}</time>
      <Title id="geomusica-launch-title">{copy.title}</Title>
      <p className="geomusica-launch__lead">{copy.lead}</p>
      <img src={launch.image} alt={copy.alt} />
      <p>{copy.body}</p>
      <p>{copy.listenLead}</p>
      <ul className="geomusica-launch__links">
        <li><a href={launch.site}>{copy.site}</a></li>
        <li><a href={launch.listen}>{copy.listen}</a></li>
        <li><a href={launch.film}>{copy.film}</a></li>
        <li>{entry ? <Link to="/geomusica">{copy.section}</Link> : <Link to={`/works/${launch.slug}`}>{copy.entry}</Link>}</li>
      </ul>
    </article>
  )
}
