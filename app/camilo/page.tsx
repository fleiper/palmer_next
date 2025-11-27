import React from 'react';
import '../hooks/faculdades.css'
export default function HomePage() {
  return (
    <section
      className="main">
      <section>
        <img src="/CENTROLogo.png" alt="Logo da IIES" className="college-logo" />



        <p className="description">
          O Centro Universitário São Camilo – Sorocaba é reconhecido pela forte
          tradição na área da saúde, oferecendo formação humanizada, estrutura
          moderna e laboratórios de ponta. A instituição prioriza excelência
          acadêmica, ética profissional e integração entre teoria e prática.
        </p>


        <div className="gallery-grid">
          <div className="image-card">
            <img
              src="/CENTRO4.jpg"
              alt="Fachada da FATEC"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/CENTRO1.png"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/CENTRO2.jpg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/CENTRO3.jpg"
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
                <td>Medicina</td>
                <td>Integral</td>
                <td>12 Semestres</td>
              </tr>
              <tr>
                <td>Enfermagem</td>
                <td>Manhã e Noite</td>
                <td>10 Semestres</td>
              </tr>
              <tr>
                <td>Nutrição</td>
                <td>Manhã</td>
                <td>8 Semestres</td>
              </tr>
              <tr>
                <td>Fisioterapia</td>
                <td>Manhã e Noite</td>
                <td>10 Semestres</td>
              </tr>
              <tr>
                <td>Psicologia</td>
                <td>Manhã e Noite</td>
                <td>10 Semestres</td>
              </tr>
              <tr>
                <td>Biomedicina</td>
                <td>Manhã</td>
                <td>8 Semestres</td>
              </tr>
            </tbody>
          </table>
        </div>

        <video
          src="/camilo.mp4"
          className="video"
          controls
          aria-label=""
        >
        </video>
        <ul>
          <li><b>Status:</b> Privada</li>
          <li><b>Nota no MEC:</b> 4⭐</li>
          <li><b>Cidade:</b> Sorocaba</li>
          <li><b>Forma de ingressão:</b> Vestibular</li>
        </ul>


        <a
          href="https://saocamilo-sp.br/"
          target="_blank"
          rel="noopener noreferrer"
          className="official-link"
        >
          Acessar Site Oficial
        </a>
        <a
          href="/facul"
          rel="noopener noreferrer"
          className="official-link"
        >
          Voltar
        </a>
      </section>
    </section>
  );
}