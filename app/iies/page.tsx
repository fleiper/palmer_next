import React from 'react';
import '../hooks/faculdades.css'

export default function HomePage() {
  return (
    <main className="main">
      <section>
        <img src="/IIESLogo.png" alt="Logo da IIES" className="college-logo" />


        <p className="description">
          O Instituto Itapetiningano de Ensino Superior (IIES) Oferece cursos de graduação e pós-graduação
          em diversas áreas do conhecimento (humanas, exatas e biológicas), com autorização e reconhecimento do MEC.
          O foco da instituição é a formação profissional e o desenvolvimento regional.
        </p>

        <div className="gallery-gridg">
          <div className="image-card">
            <img
              src="/IIES1.jpg"
              alt="Fachada da FATEC"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/IIES2.jpg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/IIES3.jpg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/IIES4.jpg"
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
          src="/iies.mp4"
          className="videog"
          controls
          aria-label="Vídeo institucional da IIES Itapetininga"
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
          href="https://www.iies.edu.br/"
          target="_blank"
          rel="noopener noreferrer"
          className="official-linkg"
        >
          Acessar Site Oficial
        </a>
        <a
          href="/facul"
          rel="noopener noreferrer"
          className="official-linkg"
        >
          Voltar
        </a>
      </section>
    </main>
  );
}