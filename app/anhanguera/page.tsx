'use client';
import React from 'react';

import '../hooks/faculdades.css'

export default function Home() {
  return (
    <main className="main">
      <img src="/logoanh.png" alt="Logo da FATEC" className="college-logo" />

      <p className="description">
        A Faculdade Anhanguera de Itapetininga é uma instituição privada de ensino superior localizada no centro da cidade.
        Oferece cursos presenciais e EAD em diversas áreas, com infraestrutura moderna, laboratórios e salas de estudo.
        O campus se destaca pelo fácil acesso, integração com o mercado local e foco na formação prática dos alunos,
        preparando-os para o mercado de trabalho da região.
      </p>

      <section>
        <div className="gallery-grido">
          <div className="image-card">
            <img
              src="/salaagh.jpg"
              alt="Fachada da ANHANGUERA"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/salaagh2.jpg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/salaagh4.jpg"
              alt="Laboratórios e Ambientes"
              className="college-image"
            />
          </div>
          <div className="image-card">
            <img
              src="/salaagh3.jpg"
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
                <td>Análise e Desenvolvimento de Sistemas</td>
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


        <video
          src="/Anhanguera_Coordenador.mp4"
          className="videoo"
          controls
          aria-label="Vídeo institucional da Anhanguera Itapetininga"
        >
        </video>
        <ul>
          <li><b>Status:</b> Privada</li>
          <li><b>Nota no MEC:</b> 3⭐</li>
          <li><b>Cidade:</b> Itapetininga</li>
          <li><b>Forma de ingresso:</b> ENEM / Vestibular / Vestibular Online</li>
          <li><b>Aceita ProUni:</b> Sim (oferta de bolsas integrais e parciais).</li>
          <li><b>Aceita FIES:</b> Sim — há oferta de financiamento via FIES nos cursos listados.</li>
        </ul>
        <a
          href="https://cursos.anhanguera.com/selecao/inscricao?gclsrc=aw.ds&utm_source=google&utm_medium=cpc&utm_term=anhanguera&utm_content=gagp-090-001_gads_sch-l1_prim_grad_aedu_aon_grad_ecomm_institucional-ampla_na_na_inscricoes_auto_kwd_marca-google&utm_campaign=gagp-090_gads_sch-l1_prim_grad_aedu_aon_grad_ecomm_institucional-ampla_na_na_inscricoes&gad_source=1&gad_campaignid=21847956858&gclid=cjwkcaiaz_dibhbjeiwavh2xwncukgmp92psqsqjfhmove9pyfb6gg2rpfvj3ng2qw74mmrfldh9fxoclnwqavd_bwe"
          target="_blank"
          rel="noopener noreferrer"
          className="official-linko"
        >
          Acessar Site Oficial
        </a>
        <a
          href="/facul"
          rel="noopener noreferrer"
          className="official-linko"
        >
          Voltar
        </a>
      </section>
    </main>
  );
}