import React from 'react';
import '../hooks/faculdades.css'

export default function HomePage() {
  return (
    <section
      className="main">
      <section>
        <img src="/UNISOLogo.png" alt="Logo da IIES" className="college-logo" />



        <p className="description">
          A Universidade de Sorocaba (UNISO) é uma instituição privada de ensino
          superior reconhecida pela qualidade acadêmica, corpo docente experiente
          e projetos que integram teoria e prática. Possui ampla infraestrutura,
          laboratórios modernos e forte conexão com o mercado regional.
        </p>

        <div className="gallery-gridb">
          <div className="image-card">
            <img
              src="/UNISO1.png"
              alt="Fachada da FATEC"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/UNISO2.jpg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/UNISO3.jpg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/UNISO4.png"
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
                <td>Direito</td>
                <td>Manhã e Noite</td>
                <td>10 Semestres</td>
              </tr>
              <tr>
                <td>Administração</td>
                <td>Manhã e Noite</td>
                <td>8 Semestres</td>
              </tr>
              <tr>
                <td>Engenharia Civil</td>
                <td>Integral</td>
                <td>10 Semestres</td>
              </tr>
              <tr>
                <td>Enfermagem</td>
                <td>Integral e Noite</td>
                <td>10 Semestres</td>
              </tr>
              <tr>
                <td>Psicologia</td>
                <td>Manhã e Noite</td>
                <td>10 Semestres</td>
              </tr>
              <tr>
                <td>Sistemas de Informação</td>
                <td>Noite</td>
                <td>8 Semestres</td>
              </tr>
            </tbody>
          </table>
        </div>

        <video
          src="/senac.mp4"
          className="videob"
          controls
          aria-label=""
        >
        </video>
        <ul>
          <li><b>Status:</b> Privada</li>
          <li><b>Nota no MEC:</b> 5⭐</li>
          <li><b>Cidade:</b> Sorocaba</li>
          <li><b>Forma de ingressão:</b> Vestibular / ENEM</li>
        </ul>

        <a
          href="https://vestibular.uniso.br/?gad_source=1&gad_campaignid=23178861739&gbraid=0AAAAADdK48-LHCaTY2FirAK9fnrlW9S-L&gclid=CjwKCAiAz_DIBhBJEiwAVH2XwEUBZ9AFne3dXrutBVHTkRTtxjpDU8KvKodx7nQsABeW4ButXTUsqhoChYoQAvD_BwE%22"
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
    </section>
  );
}