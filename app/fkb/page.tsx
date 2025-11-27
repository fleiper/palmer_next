
import React from 'react';
import '../hooks/faculdades.css'

export default function HomePage() {
  return (
    <main className="main">
      <section>
        <img src="/FKBLogo.png" alt="Logo da IIES" className="college-logo" />



        <p className="description">
          A FKB é uma instituição privada de ensino superior localizada em Itapetininga (SP),
          mantida pela Fundação Karnig Bazarian. Oferece cursos de graduação em diversas áreas,
          com foco na formação prática e no mercado de trabalho regional.
          A faculdade possui infraestrutura moderna, incluindo laboratórios, academia e centro de convenções,
          e se destaca pelo fácil acesso e integração com a comunidade local.
        </p>

        <div className="gallery-gridb">
          <div className="image-card">
            <img
              src="/FKB1.png"
              alt="Fachada da ANHANGUERA"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/FKB2.png"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/FKB3.png"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/FKB4.png"
              alt="Laboratórios e Ambientes"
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
                <td>Direito (Bacharelado)</td>
                <td>Noite</td>
                <td>10 Semestres</td>
              </tr>
              <tr>
                <td>Administração (Bacharelado)</td>
                <td>Noite</td>
                <td>8 Semestres</td>
              </tr>
              <tr>
                <td>Educação Física (Bacharelado)</td>
                <td>Noite</td>
                <td>8 Semestres</td>
              </tr>
              <tr>
                <td>Educação Física (Licenciatura)</td>
                <td>Noite</td>
                <td>8 Semestres</td>
              </tr>
            </tbody>
          </table>
        </div>

        <video
          src="/fkb.mp4"
          className="videob"
          controls
          aria-label="Vídeo institucional da FKB Itapetininga"
        >
          Seu navegador não suporta o elemento de vídeo.
        </video>
        <ul>
          <li><b>Status:</b> Privada</li>
          <li><b>Nota no MEC:</b> 3⭐</li>
          <li><b>Cidade:</b> Itapetininga</li>
          <li><b>Forma de ingressão:</b> Vestibular Próprio</li>
        </ul>
        <a
          href="https://www.fkb.br"
          rel="noopener noreferrer"
          className="official-linkb"
        >
          Acessar Site Oficial
        </a>
        <a
          href="/facul"
          target="_blank"
          rel="noopener noreferrer"
          className="official-linkb"
        >
          Voltar
        </a>
      </section>
    </main>
  );
}