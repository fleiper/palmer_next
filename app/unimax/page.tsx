import '../hooks/faculdades.css'
export default function HomePage() {
    return (
        <main className="main">
            <section>
                <img src="/unimaxlogo.png" alt="Logo da IIES" className="college-logo" />



                <p className="description">
                    Centro Universitário Max Planck (UniMAX): Uma instituição de ensino superior privada localizada em Indaiatuba, São Paulo. Oferece cursos de graduação, pós-graduação e aperfeiçoamento profissional em áreas como ciências humanas, exatas e saúde (incluindo Medicina). A instituição é bem avaliada pelo Ministério da Educação (MEC), recebendo nota máxima (5) em diversos critérios, como corpo docente e infraestrutura.
                </p>

                <div className="gallery-gridb">
                    <div className="image-card">
                        <img
                            src="/unimax1.png"
                            alt="Fachada da FATEC"
                            className="college-image"
                        />
                    </div>
                    <div className="image-card">
                        <img
                            src="/unimax2.png"
                            alt="Laboratórios e Ambientes"
                            className="college-image"
                        />
                    </div>
                    <div className="image-card">
                        <img
                            src="/unimax3.png"
                            alt="Laboratórios e Ambientes"
                            className="college-image"
                        />
                    </div>
                    <div className="image-card">
                        <img
                            src="/unimax4.png"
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
                                <td>Administração (Bacharelado)</td>
                                <td>Noite</td>
                                <td>8 Semestres</td>
                            </tr>
                            <tr>
                                <td>Arquitetura e Urbanismo (Bacharelado)</td>
                                <td>Noite</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>Biomedicina (Bacharelado)</td>
                                <td>Noite</td>
                                <td>8 Semestres</td>
                            </tr>
                            <tr>
                                <td>Ciências contábeis (Bacharelado)</td>
                                <td>Noite</td>
                                <td>8 Semestres</td>
                            </tr>
                            <tr>
                                <td>Direito – Matutino (Bacharelado)</td>
                                <td>Manhã</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>Direito – Noturno (Bacharelado)</td>
                                <td>Noite</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>Educação Física (Bacharelado)</td>
                                <td>Noite</td>
                                <td>8 Semestres</td>
                            </tr>
                            <tr>
                                <td>Educação Física (Licenciatura)</td>
                                <td>Noite</td>
                                <td>8 Semestres</td>
                            </tr>
                            <tr>
                                <td>Enfermagem (Bacharelado)</td>
                                <td>Noite</td>
                                <td>8 Semestres</td>
                            </tr>
                            <tr>
                                <td>Engenharia Agronômica (Bacharelado)</td>
                                <td>Noite</td>
                                <td>10 Semestres</td>
                            </tr>

                            <tr>
                                <td>Engenharia Civil (Bacharelado)</td>
                                <td>Noite</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>Engenharia de Software (Bacharelado)</td>
                                <td>Noite</td>
                                <td>8 Semestres</td>
                            </tr>
                            <tr>
                                <td>Estética e Cosmética (Tecnólogo)</td>
                                <td>Noite</td>
                                <td>5 Semestres</td>
                            </tr>
                            <tr>
                                <td>Farmácia (Bacharelado)</td>
                                <td>Noite</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>Fisioterapia (Bacharelado)</td>
                                <td>Noite</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>Medicina Veterinária (Bacharelado)</td>
                                <td>Noite</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>Nutrição (Bacharelado)</td>
                                <td>Noite</td>
                                <td>8 Semestres</td>
                            </tr>
                            <tr>
                                <td>Odontologia (Bacharelado)</td>
                                <td>Noite</td>
                                <td>10 Semestres</td>
                            </tr>
                            <tr>
                                <td>Pedagogia (Licenciatura)</td>
                                <td>Noite</td>
                                <td>8 Semestres</td>
                            </tr>
                            <tr>
                                <td>Psicologia (Bacharelado)</td>
                                <td>Noite</td>
                                <td>10 Semestres</td>
                            </tr>


                        </tbody>
                    </table>
                </div>
                <video
                    src="/unimax.mp4"
                    className="videob"
                    controls
                    aria-label="Vídeo institucional da UNIMAX"
                >
                    Seu navegador não suporta o elemento de vídeo.
                </video>
                <ul>
                    <li><b>Status:</b> Privada</li>
                    <li><b>Nota no MEC:</b> 4⭐</li>
                    <li><b>Cidade:</b> Indaiatuba</li>
                    <li><b>Forma de ingressão:</b> Vestibular / ENEM</li>
                </ul>
                <a
                    href="https://unimax.grupounieduk.com.br/graduacao"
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