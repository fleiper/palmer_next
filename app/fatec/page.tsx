import React from 'react';
import '../hooks/faculdades.css';

export default function HomePage() {
  return (
    <section className="main">
      <section>
        <img src="/fateclogo.png" alt="Logo da FATEC" className="college-logo" />


        {/* --- DESCRIÇÃO DETALHADA --- */}
        <p className="description">
          Referência em ensino público de excelência, a <strong>FATEC Itapetininga</strong> oferece
          graduação tecnológica 100% gratuita, focada nas demandas reais do mercado de trabalho.
          <br /><br />
          Com uma infraestrutura de ponta e laboratórios modernos, a instituição une teoria e prática
          para formar profissionais altamente qualificados. Além do corpo docente especializado,
          a faculdade possui fortes parcerias com empresas da região, facilitando o acesso a
          estágios e garantindo altas taxas de empregabilidade para seus alunos.
        </p>


        {/* --- GALERIA DE IMAGENS --- */}
        <div className="gallery-grid">
          <div className="image-card">
            <img
              src="/fatec-fachada.jpeg"
              alt="Fachada da FATEC"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/sala-fatec.jpg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/biblioteca-fatec.jpg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/plantabaixa-fatec.jpg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
        </div>

        {/* --- TABELA DE CURSOS --- */}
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
                <td>Agronegócio</td>
                <td>Noite</td>
                <td>6 Semestres</td>
              </tr>
              <tr>
                <td>Comércio Exterior</td>
                <td>Manhã e Noite</td>
                <td>6 Semestres</td>
              </tr>
              <tr>
                <td>Análise e Des. de Sistemas</td>
                <td>Manhã e Noite</td>
                <td>6 Semestres</td>
              </tr>
              <tr>
                <td>Gestão da Produção Industrial</td>
                <td>Noite</td>
                <td>6 Semestres</td>
              </tr>
              <tr>
                <td>Gestão Ambiental</td>
                <td>Manhã</td>
                <td>6 Semestres</td>
              </tr>
              <tr>
                <td>Gestão Empresarial - EAD</td>
                <td>Online</td>
                <td>6 Semestres</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* --- VIDEO DE I.A --- */}
        <video
          src="/Videofatec2.mp4"
          className="video"
          controls
          aria-label="Vídeo institucional"
        >
          Seu navegador não suporta o elemento de vídeo.
        </video>

         {/* --- INFOS--- */}
        <ul>
          <li><b>Status:</b> Pública</li>
          <li><b>Nota no MEC:</b> 3.0 ⭐</li>
          <li><b>Cidade:</b>Itapetininga</li>
          <li><b>Forma de ingressão:</b> Vestibular Próprio</li>
        </ul>

         {/* --- BOTÕES DE VOLTAR --- */}
        <a
          href="https://www.fatecitapetininga.edu.br/"
          target="_blank"
          rel="noopener noreferrer"
          className="official-link"
        >
          Acessar Site Oficial
        </a>        <a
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