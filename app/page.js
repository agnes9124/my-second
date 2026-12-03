import Enter from "./Enter";
import { site } from "../data/site";

export default function Home() {
  const { track1, track2, work } = site;
  return (
    <>
      <Enter name={site.name} />

      <header className="hero">
        <h1>{site.name}</h1>
        <p>{site.tagline}</p>
        <nav aria-label="Sections">
          <a href="#music">Music</a>
          <a href="#work">Mixing</a>
          <a href="#book">Book</a>
        </nav>
      </header>

      <main>
        <section id="music" className="block">
          <h2>Drums</h2>

          <article className="track">
            <div className="track-text">
              <h3>{track1.title}</h3>
              <p>{track1.note}</p>
            </div>
            <video className="media media-square" controls preload="none" playsInline poster={track1.poster} src={track1.src} />
          </article>

          <article className="track">
            <div className="track-text">
              <h3>{track2.title}</h3>
              <p>{track2.note}</p>
              <a className="textlink" href={track2.url} target="_blank" rel="noopener noreferrer">Open on YouTube</a>
            </div>
            <div className="media media-wide">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/videoseries?list=${track2.playlistId}`}
                title={track2.title}
                loading="lazy"
                allow="encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </article>
        </section>

        <section id="work" className="block">
          <h2>Mixing and recording</h2>
          <ul className="work">
            {work.map((w) => (
              <li key={w.title}>
                <a href={w.url} target="_blank" rel="noopener noreferrer">
                  <span className="work-title">{w.title}</span>
                  <span className="work-meta">{[w.by, w.role].filter(Boolean).join(", ")}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="book" className="book">
        <a className="book-btn" href={site.bookUrl} target="_blank" rel="noopener noreferrer">
          {site.bookLabel}
        </a>
        <p>{site.name}</p>
      </footer>
    </>
  );
}
