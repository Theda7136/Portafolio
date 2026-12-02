import { perfil, acerca, busco, experiencia, proyectos, openSource, stack } from "@/lib/data";

function A({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const externo = href.startsWith("http");
  return (
    <a href={href} className={className} {...(externo ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <div className="w">
      <nav>
        <span className="me">{perfil.corto}</span>
        <div className="l">
          <a href="#proyectos">Proyectos</a>
          <a href="#open-source">Open source</a>
          <a href="#contacto">Contacto</a>
        </div>
      </nav>

      <header>
        <img className="av" src={perfil.foto} alt={perfil.nombre} width={72} height={72} />
        <h1>{perfil.nombre}</h1>
        <p className="intro">{perfil.intro}</p>
        <div className="meta">
          <span className="dot"><i />{perfil.disponible}</span>
          <A href={perfil.github} className="u">GitHub</A>
          <A href={perfil.linkedin} className="u">LinkedIn</A>
          <a href={`mailto:${perfil.correo}`} className="u">Correo</a>
        </div>
      </header>

      <section>
        <h2>Acerca de</h2>
        {acerca.map((p) => <p key={p}>{p}</p>)}
        <p className="m">{busco}</p>
      </section>

      <section>
        <h2>Experiencia</h2>
        {experiencia.map((e) => (
          <div className="job" key={e.empresa}>
            <img src={e.logo} alt="" width={36} height={36} />
            <div className="grow">
              <div className="row"><A href={e.url}><b>{e.empresa}</b></A><span className="d">{e.periodo}</span></div>
              <div className="m">{e.cargo}</div>
            </div>
          </div>
        ))}
      </section>

      <section id="proyectos">
        <h2>Proyectos</h2>
        <div className="grid">
          {proyectos.map((p) => (
            <article className="card" key={p.nombre}>
              <div className="img"><img src={p.imagen} alt={`Captura de ${p.nombre}`} /></div>
              <h3>{p.nombre}</h3>
              <p>{p.descripcion}</p>
              <div className="tags">{p.stack.join(" · ")}</div>
              <div className="links">
                {p.enlaces.map((l) => l.url
                  ? <A key={l.texto} href={l.url} className="u">{l.texto}</A>
                  : <span key={l.texto}>{l.texto}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="open-source">
        <h2>Open source</h2>
        {openSource.map((o) => (
          <A key={o.repo + o.pr} href={`https://github.com/${o.repo}/pull/${o.pr}`} className="pr">
            <span className="r">{o.repo}</span>
            <span><span className="n">#{o.pr}</span>{o.titulo}</span>
            <span className={o.estado === "Fusionado" ? "s" : "s o"}>{o.estado}</span>
          </A>
        ))}
      </section>

      <section>
        <h2>Stack</h2>
        <p>{stack}</p>
      </section>

      <section id="contacto">
        <h2>Contacto</h2>
        <p>
          Escríbeme a <a className="u" href={`mailto:${perfil.correo}`}>{perfil.correo}</a> o por{" "}
          <A className="u" href={perfil.linkedin}>LinkedIn</A>. Respondo en horario de Colombia.
        </p>
      </section>

      <footer><span>© 2026 {perfil.nombre}</span><span>Envigado, Colombia</span></footer>
    </div>
  );
}
