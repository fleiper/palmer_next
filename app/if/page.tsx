
import React from 'react';
import '../hooks/faculdades.css'

export default function HomePage() {
  return (
    <main className="main">
      <section>
        <img src="/iflogo.png" alt="Logo da FATEC" className="college-logo" />

        <p className="description">
          O IFSP é uma instituição pública federal de ensino, gratuita, que oferece cursos técnicos,
          de graduação e pós-graduação. Com campi espalhados pelo estado de São Paulo, o IFSP foca na formação
          prática e tecnológica, integrando teoria e prática para preparar profissionais para o mercado de trabalho
          e para a pesquisa científica.
        </p>
        <div className="gallery-gridg">
          <div className="image-card">
            <img
              src="/ifsala4.jpg"
              alt="Fachada da FATEC"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/ifsala3.jpg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/ifsala.jpg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/ifsala2.jpg"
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
                <td>Técnico em Edificações</td>
                <td>Tarde</td>
                <td>10 Semestres</td>
              </tr>
              <tr>
                <td>Técnico em Informática</td>
                <td>Noite</td>
                <td>8 Semestres</td>
              </tr>
              <tr>
                <td>Técnico em Mecânica</td>
                <td>Noite</td>
                <td>8 Semestres</td>
              </tr>
              <tr>
                <td>Técnico em Informática Integrado ao Ensino Médio</td>
                <td>Manhã</td>
                <td>8 Semestres</td>
              </tr>
              <tr>
                <td>Técnico em Eletromecânica Integrado ao Ensino Médio</td>
                <td>Manhã</td>
                <td>8 Semestres</td>
              </tr>
              <tr>
                <td>Licenciatura em Física (graduação)</td>
                <td>Manhã</td>
                <td>8 Semestres</td>
              </tr>
              <tr>
                <td>Licenciatura em Matemática (graduação)</td>
                <td>Manhã</td>
                <td>8 Semestres</td>
              </tr>
              <tr>
                <td>Bacharelado em Engenharia Mecânica (graduação)</td>
                <td>Manhã</td>
                <td>8 Semestres</td>
              </tr>
            </tbody>
          </table>
        </div>

        <video
          src="/if.mp4"
          className="videog"
          controls
          aria-label="Vídeo institucional da IFSP Itapetininga"
        >
        </video>
        <ul>
          <li><b>Status:</b> Pública Federal</li>
          <li><b>Nota no MEC:</b> 5⭐ </li>
          <li><b>Cidade:</b> Itapetininga</li>
          <li><b>Forma de ingressão:</b> ENEM / Sisu / Vestibular</li>
        </ul>

        <a
          href="https://www.ifsp.edu.br"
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