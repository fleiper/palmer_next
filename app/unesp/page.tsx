import React from 'react';
import '../hooks/faculdades.css'

export default function HomePage() {
  return (
    <section
      className="main">
      <section>
        <img src="/unesplogo.png" alt="Logo da IIES" className="college-logo" />


        <p className="description">
          A UNESP – Câmpus Sorocaba é uma instituição pública de ensino superior
          reconhecida pela excelência acadêmica, pesquisa científica e inovação.
          Conta com infraestrutura completa, laboratórios avançados e projetos de
          extensão que aproximam os estudantes da prática profissional.
        </p>
        <div className="gallery-gridb">
          <div className="image-card">
            <img
              src="/unesp1.jpg"
              alt="Fachada da FATEC"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/unesp2.jpg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/unesp3.jpeg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/unesp4.jpg"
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
                <td>Engenharia de Produção</td>
                <td>Integral</td>
                <td>10 Semestres</td>
              </tr>
              <tr>
                <td>Engenharia de Controle e Automação</td>
                <td>Integral</td>
                <td>10 Semestres</td>
              </tr>
              <tr>
                <td>Engenharia Ambiental</td>
                <td>Integral</td>
                <td>10 Semestres</td>
              </tr>
              <tr>
                <td>Ciências Biológicas</td>
                <td>Integral</td>
                <td>8 Semestres</td>
              </tr>
              <tr>
                <td>Pedagogia</td>
                <td>Noturno</td>
                <td>8 Semestres</td>
              </tr>
              <tr>
                <td>Sistemas de Informação</td>
                <td>Noturno</td>
                <td>8 Semestres</td>
              </tr>
            </tbody>
          </table>
        </div>

        < video
          src="unesp.mp4"
          className="videob"
          controls
          aria-label=""
        >
        </video>
        <ul>
          <li><b>Status:</b> Pública Estadual</li>
          <li><b>Nota no MEC:</b> 5⭐</li>
          <li><b>Cidade:</b> Sorocaba</li>
          <li><b>Forma de ingressão:</b> ENEM / Vestibular (Vunesp)</li>
        </ul>

        <a
          href="https://www.sorocaba.unesp.br/"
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