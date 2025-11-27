import '../hooks/faculdades.css'
export default function HomePage() {
    return (
        <main className="main">
            <section>
                <img src="/ufscarlogo.jpg" alt="Logo da Ufscar" className="college-logo" />
                <p className="description">
                    A UFSCar é uma universidade pública federal muito bem avaliada, com forte qualidade de ensino e pesquisa.
                    Possui 4 campi (São Carlos, Sorocaba, Araras e Lagoa do Sino), oferece diversos cursos de graduação e pós-graduação,
                    tem ótima infraestrutura (bibliotecas, laboratórios, áreas esportivas, restaurante universitário) e professores
                    altamente qualificados. É reconhecida pela excelência acadêmica e pelos projetos de extensão que impactam a comunidade.
                </p>
                <div className="gallery-grido">
                    <div className="image-card">
                        <img
                            src="/ufscar4.jpg"
                            alt="Alunos"
                            className="college-image"
                        />
                    </div>
                    <div className="image-card">
                        <img
                            src="/ufscar3.jpeg"
                            alt="Sala"
                            className="college-image"
                        />
                    </div>
                    <div className="image-card">
                        <img
                            src="/ufscar2.jpeg"
                            alt="Sala de aula"
                            className="college-image"
                        />
                    </div>
                    <div className="image-card">
                        <img
                            src="/ufscar1.jpeg"
                            alt="Other classroom"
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
                                <td>Administração</td>
                                <td>Noite</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>Ciências Econômicas</td>
                                <td>Noite</td>
                                <td>8 Semestres</td>
                            </tr>
                            <tr>
                                <td>Engenharia de Produção</td>
                                <td>Integral</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>Engenharia de Computação</td>
                                <td>Integral</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>Ciências Biológicas</td>
                                <td>Integral</td>
                                <td>8 Semestres</td>
                            </tr>
                            <tr>
                                <td>Física</td>
                                <td>Integral</td>
                                <td>8 Semestres</td>
                            </tr>
                            <tr>
                                <td>Geografia (licenciatura)</td>
                                <td>Noite</td>
                                <td>8 Semestres</td>
                            </tr>

                        </tbody>
                    </table>
                </div>
                <video
                    src="/unifatecie.mp4"
                    className="videoo"
                    controls
                    aria-label="Vídeo institucional da Ufscar"
                >
                    Seu navegador não suporta o elemento de vídeo.
                </video>
                <ul>
                    <li><b>Status:</b> Pública Federal</li>
                    <li><b>Nota no MEC:</b> 5⭐</li>
                    <li><b>Cidade:</b> Sorocaba</li>
                    <li><b>Forma de ingressão:</b> Sisu / ENEM</li>
                </ul>
                <a
                    href="https://www.sorocaba.ufscar.br"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="official-linko"
                >
                    Acessar Site Oficial
                </a>

                <a
                    href="/facul"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="official-linko"
                >
                    Voltar
                </a>
            </section>
        </main>
    );
}