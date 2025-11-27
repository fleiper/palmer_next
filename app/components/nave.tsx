'use client';

import './nav.css'
import { useRouter } from 'next/navigation';

export default function Navbar({ texto }: { texto: string }) {
    const router = useRouter();

    const handleLogout = () => {
        localStorage.removeItem('logged');
        localStorage.removeItem('usuario');
        router.push('/');
    };

    return (
        <nav className="barra">
            <h1 className="titulo">{texto}</h1>
            <div className="controle">
                <ul>
                    <li> <a href="Buscar">Excluir</a></li>
                    <li> <a href="Conta">Editar</a></li>
                </ul>
            </div>
        </nav>
    )
}