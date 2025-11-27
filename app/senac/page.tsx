import '../hooks/faculdades.css'
export default function HomePage() {
    return (
        <main className="main">
            <section>
        <img src="/SENACLogo.png" alt="Logo do Senac" className="college-logo" />
                <p className="description">
                    O Senac Sorocaba é uma escola profissional que oferece cursos técnicos, livres e de qualificação em áreas como gestão, TI, 
                    beleza, gastronomia e serviços. Possui infraestrutura moderna com laboratórios e biblioteca, foco em prática e empregabilidade, 
                    além de programas de bolsas que tornam os cursos acessíveis.
                </p>
            <div className="gallery-gridb">
          <div className="image-card">
            <img
              src="/SENAC1.jpg"
              alt="Sala"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/SENAC2.jpg"
              alt="Sala"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/SENAC3.webp"
              alt="Sala"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/SENAC4.webp"
              alt="Sala"
              className="college-image"
            />
          </div>
        </div>
                <h2 className="section-title">📘 Cursos Oferecidos</h2>
 
                <div className="table-wrapper">
                    <table className="courses-table">
                        <thead>
                            <tr>
                                <th>Curso</th>
                                <th>Período</th>
                                <th>Duração</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Análise e Desenvolvimento de Sistemas</td>
                                <td>Noite</td>
                                <td>5 Semestres</td>
                            </tr>
                            <tr>
                                <td>Design de Interiores</td>
                                <td>Noite</td>
                                <td>4 Semestres</td>
                            </tr>
                            <tr>
                                <td>Gestão de Recursos Humanos</td>
                                <td>Noite</td>
                                <td>4 Semestres</td>
                            </tr>
                            <tr>
                                <td>Marketing</td>
                                <td>Noite</td>
                                <td>4 Semestres</td>
                            </tr>
                            <tr>
                                <td>Estética e Cosmética</td>
                                <td>Noite</td>
                                <td>6 Semestres</td>
                            </tr>
                            
                        </tbody>
                    </table>
                </div>
                <video
                    src="/uniso.mp4"
                    className="videob"
                    controls
                    aria-label="Vídeo institucional da Senac Sorocaba"
                >
                    Seu navegador não suporta o elemento de vídeo.
                </video>
            <ul>
  <li><b>Status:</b> Privada (Sistema S)</li>
  <li><b>Nota no MEC:</b> 5⭐</li>
  <li><b>Cidade:</b> Sorocaba</li>
  <li><b>Forma de ingressão:</b> Vestibular / Provas</li>
</ul>

                <a
                    href="https://www.sp.senac.br/senac-sorocaba"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="official-linkb"
                >
                    Acessar Site Oficial
                </a>
 
                <a
                    href="/facul"
                    rel="noopener noreferrer"
                    className="official-linkb"
                >
                    Voltar
                </a>
            </section>
        </main>
    );
}
