import React from 'react';
import '../hooks/faculdades.css'
export default function HomePage() {
  return (
    <section
      className="main">
      <section>
        <img src="/facenslogo2.png" alt="Logo da IIES" className="college-logo" />


        <p className="description">
          O Centro Universitário Facens é uma das instituições mais reconhecidas
          da região, destacando-se pela inovação, tecnologia e excelência no
          ensino. Possui laboratórios avançados, iniciativas de smart campus e
          projetos práticos que preparam os alunos para o mercado de trabalho.
        </p>

        <div className="gallery-gridb">
          <div className="image-card">
            <img
              src="/facens1.jpg"
              alt="Fachada da FATEC"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/facens2.jpg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/facens5.jpg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/facens4.jpg"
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
                <td>Engenharia de Software</td>
                <td>Manhã e Noite</td>
                <td>8 Semestres</td>
              </tr>
              <tr>
                <td>Engenharia Mecânica</td>
                <td>Integral e Noite</td>
                <td>10 Semestres</td>
              </tr>
              <tr>
                <td>Engenharia Elétrica</td>
                <td>Integral e Noite</td>
                <td>10 Semestres</td>
              </tr>
              <tr>
                <td>Arquitetura e Urbanismo</td>
                <td>Manhã e Noite</td>
                <td>10 Semestres</td>
              </tr>
              <tr>
                <td>Ciência da Computação</td>
                <td>Manhã e Noite</td>
                <td>8 Semestres</td>
              </tr>
              <tr>
                <td>Design</td>
                <td>Manhã</td>
                <td>8 Semestres</td>
              </tr>
            </tbody>
          </table>
        </div>

        <video
          src="/facens.mp4"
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
          href="https://facens.br/"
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