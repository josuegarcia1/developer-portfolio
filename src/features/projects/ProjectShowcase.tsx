import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/shared/components/Icon";
const roadmap=[
 {id:"P00",tag:"Next.js",title:"Portafolio profesional",description:"Sitio responsive para presentar mi perfil y proyectos.",image:"/images/portfolio.svg",active:true},
 {id:"P01",tag:"JavaScript",title:"Control de gastos",description:"Registro y análisis de gastos personales. Proyecto planificado.",image:"/images/expenses.svg",active:false},
 {id:"P02",tag:"React",title:"Aplicación del clima",description:"Consulta del clima mediante una API REST. Proyecto planificado.",image:"/images/weather.svg",active:false},
];
export function ProjectShowcase(){return <section id="proyectos" className="section"><div className="section-head"><h2 className="section-title">Proyectos destacados</h2><Link className="text-link" href="/projects">Ver catálogo <Icon name="arrow" size={17}/></Link></div><div className="project-grid">{roadmap.map(p=><article className="case-card" key={p.id}><div className="case-visual"><span className="case-tag">{p.tag}</span><Image src={p.image} alt={"Ilustración conceptual de "+p.title} width={500} height={240}/></div><div className="case-content"><h3>{p.id} · {p.title}</h3><p>{p.description}</p><div className="case-links">{p.active?<><span className="case-pending">En validación</span><a href="https://github.com/josuegarcia1/developer-portfolio"><Icon name="github" size={16}/> Código</a></>:<span className="case-pending">Próximamente · Sin demo aún</span>}</div></div></article>)}</div><p className="mt-3 text-xs text-muted">Ilustraciones conceptuales. P01 y P02 forman parte de la hoja de ruta; todavía no están publicados.</p></section>}
