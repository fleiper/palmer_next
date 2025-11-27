import React from 'react';
import '../hooks/faculdades.css'

export default function HomePage() {
  return (
    <section
      className="main">
      <section>
        <img src="/sanailogo.png" alt="Logo do Senai" className="college-logo" />


        <p className="description">
          A Faculdade SENAI de Sorocaba oferece cursos de Graduação e Pós-Graduação voltados para áreas industriais e tecnológicas, como Engenharia, Mecânica e Logística. Com foco em formação prática, a instituição conta com laboratórios modernos e parcerias com empresas, proporcionando aos alunos uma preparação direta para o mercado de trabalho. Além disso, oferece modalidades de ensino presencial e semipresencial.
        </p>
        <div className="gallery-grid">
          <div className="image-card">
            <img
              src="/senai1.jpg"
              alt="Fachada da FATEC"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/senai2.jpg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/senai3.jpg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/senai4.png"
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
                <td>Mecânica</td>
                <td>Tarde e Noite</td>
                <td>3 a 4 semestres</td>
              </tr>
              <tr>
                <td>Eletroeletrônica</td>
                <td>Tarde e Noite</td>
                <td>3 a 4 semestres</td>
              </tr>
              <tr>
                <td>Automação Industrial</td>
                <td>Tarde e Noite</td>
                <td>3 a 4 semestres</td>
              </tr>
              <tr>
                <td>Manutenção Automotiva</td>
                <td>Tarde e Noite</td>
                <td>3 semestres</td>
              </tr>
              <tr>
                <td>Desenvolvimento de Sistemas</td>
                <td>Tarde e Noite</td>
                <td>3 semestres</td>
              </tr>
              <tr>
                <td>Logística</td>
                <td>Noite</td>
                <td>3 semestres</td>
              </tr>
              <tr>
                <td>Segurança do Trabalho</td>
                <td>Noite</td>
                <td>3 semestres</td>
              </tr>
            </thead>
          </table>
        </div>



        <video
          src="senai.mp4"
          className="video"
          controls
          aria-label=""
        >
        </video>

        <ul>
          <li><b>Status:</b> Privada/Pública (Sistema S)</li>
          <li><b>Nota no MEC:</b> 5⭐</li>
          <li><b>Cidade:</b> Sorocaba</li>
          <li><b>Forma de ingressão:</b> Processo Seletivo</li>
        </ul>
        <a
          href="https://www.unip.br/"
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