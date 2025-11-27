'use client';

import Link from 'next/link';
import { useRegistro } from '@/app/hooks/useRegistro';
import './registro.css'

export default function Registro() {
  const { form, handleChange, handleRegister } = useRegistro();

  return (
    <section className='container-registro'>
      <div className="card-container">
        <div className="form-container">
          <h1>Crie sua conta</h1>
          <form onSubmit={handleRegister} className="form">
            <input
              type="text"
              name="nome"
              placeholder="Nome completo"
              value={form.nome}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="telefone"
              placeholder="Telefone"
              value={form.telefone}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="cpf"
              placeholder="CPF"
              value={form.cpf}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="senha"
              placeholder="Senha"
              value={form.password}
              onChange={handleChange}
              required
            />

            <input type="submit" value="Cadastrar" className="submit" />
          </form>

          <div className="form-buttons">
            <button type="button"><i className="fa-brands fa-google"></i></button>
            <button type="button"><i className="fa-brands fa-facebook"></i></button>
          </div>

          <div className="register-button-container">
            <p>Já tem uma conta?</p>
            <Link href="/" className="register-button-link">
              <button className="register-button">Faça o login</button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

