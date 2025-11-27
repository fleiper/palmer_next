'use client';
import { useEffect, useState } from 'react';
import api from '../lib/api';
import './nav.css'
import { useRouter } from 'next/navigation';


export default function Navbar() {
    const router = useRouter();



    const handleLogout = () => {
        localStorage.removeItem('logged');
        localStorage.removeItem('usuario');
        router.push('/');
    };

    const handleEdit = () => router.push(`/profile/${localStorage.getItem('id')}`);

    return (
     <header className="main-header">
            <div className="nav-container">
                {/* Lado Esquerdo: Logo / Marca */}
                <div className="logo-area" onClick={() => router.push('/')}>
                                <img src="/palmer.png" alt="Home" />
 
                </div>
 
 
 
                {/* Lado Direito: Navegação e Ações */}
                <nav className="nav-actions">
                    <ul className="nav-list">
                        <li>
                            <button
                                onClick={() => router.push('https://www.youtube.com/@PalmerJGT')}
                                className="icon-btn"
                                title="Youtube"
                            >
                                <img src="/Youtube_logo2.png" alt="Youtube" />
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => router.push('https://www.instagram.com/palmer_jgt/')}
                                className="icon-btn"
                                title="Instagram"
                            >
                                <img src="/Instagram_logo2.png" alt="Instagram" />
                            </button>
                        </li>
 
                         <li>
                            <button
                                onClick={() => router.push('https://www.facebook.com/share/v/1HHpX48dvQ/')}
                                className="icon-btn"
                                title="Facebook"
                            >
                                <img src="/Facebook_logo2.png" alt="Facebook" />
                            </button>
                        </li>
 
                         <li>
                            <button
                                onClick={() => router.push('https://api.whatsapp.com/send/?phone=15996026913&text&type=phone_number&app_absent=0')}
                                className="icon-btn"
                                title="Whatsapp"
                            >
                                <img src="/WhatsApp_logo2.png" alt="Whatsapp" />
                            </button>
                        </li>
                     
                     
                        <li role="separator" className="separator" aria-hidden="true"></li>
 
                        <li>
                            <button onClick={handleLogout} className="logout-btn">
                                Sair
                            </button>
                        </li>
 
                        <li>
                            <button
                                onClick={handleEdit}
                                className="icon-btn2"
                                title="Meu Perfil"
                            >
                                <img src="homem.png" alt="Perfil" />
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}