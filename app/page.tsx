import Reveals from "./reveals"
import Menu from "./menu"
import Image from 'next/image'
import { manifesto } from './manifesto'

const values = [
  ['layers','Simplicidade','Eliminamos etapas desnecessárias e deixamos claro o que fazer a seguir.'],
  ['target','Excelência','Cuidamos tanto da precisão do código quanto das palavras que aparecem na tela.'],
  ['users','Autonomia','Damos às pessoas meios de entender suas escolhas e corrigir os próprios erros.'],
  ['shield','Integridade','Cumprimos nossos compromissos e assumimos a responsabilidade quando erramos.'],
]

function Icon({name = 'arrow-right'}:{name?:string}) {
  return <svg width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <use href={`/icons.svg#i-${name}`} />
  </svg>
}

function Contours() {
  return <svg className="contours" viewBox="0 0 850 700" aria-hidden="true" fill="none">
    <defs>
      <linearGradient id="ink" x1="0" y1="1" x2="1" y2="0">
        <stop stopColor="#17634F" stopOpacity="0"/>
        <stop offset=".27" stopColor="#17634F"/>
        <stop offset=".56" stopColor="#C7E982"/>
        <stop offset=".77" stopColor="#C7E982"/>
        <stop offset="1" stopColor="#17634F"/>
      </linearGradient>
    </defs>
    <g stroke="url(#ink)" strokeWidth="1.25">
      {Array.from({length: 80}, (_,i) => {
        const t = i / 79
        return <path key={i} style={{ animationDelay: `-${t * 3}s` }} d={`M -40 ${740-170*t}
          C ${490-295*t} ${790-205*t}, ${150+275*t} ${90+490*t}, ${520+140*t} ${110+390*t}
          S ${760+140*t} ${760-900*t}, 1050 ${220-420*t}`}/>
      })}
    </g>
  </svg>
}

const logo = <a href="#inicio"><Image src="/n-logo-horizontal-white.png" alt="Nexistown" width={182} height={32} priority /></a>

export default function Home() {
  return <>
    <header id="inicio"><div className="wrap bar">
      {logo}
      <Menu/>
      <a className="button outline" href="#manifesto">Manifesto <Icon/></a>
    </div></header>
    <main>
      <Reveals/>
      <section className="hero">
        <div className="wrap">
          <Contours/>
          <div className="intro">
            <h1>A inteligência<br/>de <em>simplificar.</em></h1>
            <p>Unimos engenharia e design para criar softwares que simplificam o trabalho e ampliam a autonomia de pessoas e empresas.</p>
            <a className="button primary" href="#sobre">Conheça a Nexistown <Icon/></a>
          </div>
        </div>
      </section>
      <div data-theme="light">
        <section id="sobre" className="wrap section split">
          <h2>A Nexistown</h2>
          <div><h3>Queremos ampliar o que as pessoas são capazes de realizar.</h3>
          <p>Somos uma empresa brasileira de tecnologia. Criamos produtos de software para diferentes setores, com atenção especial às pequenas e médias empresas.</p>
          <p>Nosso ponto de partida é entender a rotina de quem vai usar cada produto. Onde a equipe perde tempo? Que informação falta na hora de decidir? As respostas orientam o que construímos.</p></div>
        </section>
        <section id="valores" className="wrap section">
          <h2>Nossos valores</h2>
          <div className="grid">{values.map(([icon,title,body])=>
            <article key={title}><Icon name={icon}/><h3>{title}</h3><p>{body}</p></article>
          )}</div>
        </section>
      </div>
      <section className="wrap section split" id="manifesto">
        <h2>Manifesto</h2>
        <div>{manifesto.map((line,i)=>i===2 ? <h3 key={line}>{line}</h3> : <p key={line}>{line}</p>)}
        <strong>A inteligência de simplificar.</strong></div>
      </section>
    </main>
    <footer><div className="wrap bar">{logo}<a href="#inicio">Voltar ao topo <Icon/></a></div></footer>
  </>
}
