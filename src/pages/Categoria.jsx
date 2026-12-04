import { Navigate, useParams } from 'react-router-dom';
import { getCategoria } from '../data/ayuda';
import PageHero from '../components/PageHero';
import { CategoryIcon, DownloadStrip } from '../components/Shared';
import { StepsAccordion, VideoCard } from '../components/HelpWidgets';
import './Categoria.css';

export default function Categoria() {
  const { slug } = useParams();
  const cat = getCategoria(slug);
  if (!cat) return <Navigate to="/ayuda" replace />;

  return (
    <div className="page categoria">
      <PageHero
        back={{ to: '/ayuda', label: 'Volver a Necesito ayuda' }}
        icon={<CategoryIcon type={cat.icon} size={76} />}
        title={cat.title}
        intro={cat.intro}
        image={cat.phone}
      />

      <div className="container">
          <div className={`categoria__grid ${cat.video2 ? 'categoria__grid--dos' : ''}`}>
          <section className="categoria__steps" aria-labelledby="que-hacer">
            <h2 id="que-hacer" className="categoria__h2">
              ¿Qué puedes hacer?
            </h2>
            <StepsAccordion pasos={cat.pasos} />
          </section>

          <aside className="categoria__side" aria-label="Video explicativo">
            <VideoCard video={cat.video} />
            {cat.video2 && <VideoCard video={cat.video2} />}
          </aside>
        </div>

        <DownloadStrip />
      </div>
    </div>
  );
}