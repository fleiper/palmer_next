'use client';

import Link from 'next/link';
import { useLogin } from './hooks/useLogin';
import Cards from './components/Cards';
import Hero from './components/Hero';
import "./hooks/Login.css"

export default function Home() {
  const { form, handleChange, handleLogin } = useLogin();
 
  return (
    <section className='container-registro'>
    <div className="card-container">
      <div className="form-container">
        <h1>Bem-vindo de volta!</h1>
 
        <form onSubmit={handleLogin} className="form">
          <input
            type="text"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="senha"
            placeholder="Senha"
            value={form.senha}
            onChange={handleChange}
            required
          />
 
          <input type="submit" value="Entrar" className="submit" />
        </form>
 
        <div className="register-button-container">
          <p>Não tem uma conta?</p>
          <Link href="/registro" className="register-button register-button-link">
            Cadastre-se
          </Link>
        </div>
      </div>
    </div>
    </section>
  );
}