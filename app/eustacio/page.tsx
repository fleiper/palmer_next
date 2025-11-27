import '../hooks/faculdades.css'
export default function HomePage() {
    return (
        <main className="main">
            <section>
                <img src="/ESTACIOLogo.png" alt="Logo do Estacio" className="college-logo" />
                <p className="description">
                    O Estácio – Polo / Campus Sorocaba é uma unidade voltada principalmente para cursos EAD e semipresenciais, oferecendo suporte
                    presencial aos alunos. Oferece graduação, pós-graduação e tecnólogos em áreas como gestão, tecnologia, saúde e humanas, com
                    infraestrutura adequada para ensino a distância e nota MEC 3.
                </p>
                <div className="gallery-gridg">
                    <div className="image-card">
                        <img
                            src="/ESTACIO1.jpeg"
                            alt="Sala"
                            className="college-image"
                        />
                    </div>
                    <div className="image-card">
                        <img
                            src="/ESTACIO2.png"
                            alt="Sala de informática"
                            className="college-image"
                        />
                    </div>
                    <div className="image-card">
                        <img
                            src="/ESTACIO3.png"
                            alt="Recepção"
                            className="college-image"
                        />
                    </div>
                    <div className="image-card">
                        <img
                            src="/ESTACIO4.png"
                            alt="Frente do prédio"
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
                                <td>5 anos</td>
                            </tr>
                            <tr>
                                <td>Engenharia de Produção</td>
                                <td>Manhã</td>
                                <td>5 anos</td>
                            </tr>
                            <tr>
                                <td>Ciência da Computação</td>
                                <td>Semipresencial</td>
                                <td>4 anos</td>
                            </tr>
                            <tr>
                                <td>Biomedicina</td>
                                <td>Noite</td>
                                <td>4 anos</td>
                            </tr>
                            <tr>
                                <td>Nutrição</td>
                                <td>Noite</td>
                                <td>2 anos</td>
                            </tr>

                        </tbody>
                    </table>
                </div>
                <video
                    src="/estacio.mp4"
                    className="videog"
                    controls
                    aria-label="Vídeo institucional do Estácio"
                >
                    Seu navegador não suporta o elemento de vídeo.
                </video>
                <ul>
                    <li><b>Status:</b> Privada</li>
                    <li><b>Nota no MEC:</b> 3⭐</li>
                    <li><b>Cidade:</b> Sorocaba</li>
                    <li><b>Forma de ingresso:</b> ENEM / Vestibular / Outras modalidades</li>
                    <li><b>Aceita ProUni:</b> Sim — Estácio participa do ProUni.</li>
                    <li><b>Aceita FIES:</b> Sim — oferece financiamento via FIES para alunos que se qualificam. </li>
                </ul>
                <a
                    href="https://estacio.br"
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