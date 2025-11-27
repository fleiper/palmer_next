import { useState } from "react"; 
import { faculdades } from "../data/Faculdades";
import "./Cards.css";
import Link from "next/link";
import HeartLike from "./Heart";

export default function Cards() {
    const [busca, setBusca] = useState('');
    
    
    const faculdadesFiltradas = faculdades.filter((faculdade) => 
        faculdade.title.toLowerCase().includes(busca.toLowerCase())
    );

    return (
        <section className="cards" id="cards">
            <h1 className="cards-title">Faculdades Parceiras</h1>
           
            <input 
                type='text' 
                placeholder="Digite o nome da faculdade..."
                value={busca} 
                onChange={(ev) => setBusca(ev.target.value)} 
                className="input" 
            />
            
            <main className="cards-container">
                {faculdadesFiltradas.map((faculdade, index) => (
                    <div key={index} className="card">
                        <div className="card-image"> <img src={faculdade.image} alt={faculdade.title} /> </div>
                        <div className="card-content">
                            <div>
                                <h3 className="card-title">{faculdade.title}</h3> 
                                <HeartLike initialCount={faculdade.like} />
                                <p className="card-description">{faculdade.description}</p>
                            </div>
                            <a href={faculdade.rota} className="card-button">
                                Conhecer Afundo
                            </a>
                        </div>
                    </div>
                ))}
                
                {/* Mensagem se não houver resultados */}
                {faculdadesFiltradas.length === 0 && (
                    <p>Nenhuma faculdade encontrada com o termo "{busca}".</p>
                )}
            </main>
        </section>
    )
}