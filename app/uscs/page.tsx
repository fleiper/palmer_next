import '../hooks/faculdades.css'
export default function HomePage() {
    return (
        <main className="main">
            <section>
                <img src="/USCSLogo.png" alt="Logo do USCS" className="college-logo" />
                <p className="description">
                    A USCS (Universidade Municipal de São Caetano do Sul) é uma instituição de ensino superior originada em São Caetano do Sul, e sedea
                    oferecendo cursos de graduação, pós-graduação, técnicos e livres em áreas como Saúde, Engenharia, Negócios, Comunicação e
                    Educação. Possui boa infraestrutura, convênios internacionais, forte vínculo com a comunidade e cursos reconhecidos pelo MEC.
                </p>
                <div className="gallery-gridb">
                    <div className="image-card">
                        <img
                            src="/USCS1.jpg"
                            alt="Palestra"
                            className="college-image"
                        />
                    </div>
                    <div className="image-card">
                        <img
                            src="/USCS2.jpg"
                            alt="Aula de anatomia"
                            className="college-image"
                        />
                    </div>
                    <div className="image-card">
                        <img
                            src="/USCS3.jpg"
                            alt="Foto em grupo"
                            className="college-image"
                        />
                    </div>
                    <div className="image-card">
                        <img
                            src="/USCS4.jpg"
                            alt="Aula"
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
                                <td>Direito</td>
                                <td>Manhã e Noite</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>Ciência da Computação</td>
                                <td>Manhã e Noite</td>
                                <td>8 Semestres</td>
                            </tr>
                            <tr>
                                <td>Psicologia</td>
                                <td>Manhã e Noite</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>Engenharia Civil</td>
                                <td>Manhã e Noite</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>Engenharia da Computação</td>
                                <td>Manhã e Noite</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>Engenharia de Produção</td>
                                <td>Manhã e Noite</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>Engenharia Elétrica</td>
                                <td>Manhã e Noite</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>EngenhariaQuímica</td>
                                <td>Manhã e Noite</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>Engenharia de Controle e Automação</td>
                                <td>Manhã e Noite</td>
                                <td>10 Semestres</td>
                            </tr>

                        </tbody>
                    </table>
                </div>
                <video
                    src="/uscs.mp4"
                    className="videob"
                    controls
                    aria-label="Vídeo institucional do USCS"
                >
                    Seu navegador não suporta o elemento de vídeo.
                </video>
                <ul>
                    <li><b>Status:</b> Pública Municipal</li>
                    <li><b>Nota no MEC:</b> Não Divulgada Pela Faculdade</li>
                    <li><b>Cidade:</b> Itapetininga</li>
                    <li><b>Forma de ingressão:</b> Vestibular Próprio</li>
                </ul>
                <a
                    href="https://uscs.edu.br"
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
        </main>
    );
}
