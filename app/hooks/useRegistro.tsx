'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import api from '@/app/lib/api';

export function useRegistro() {
  const router = useRouter();
  const [form, setForm] = useState({
    nome: '',
    email: '',
    telefone: '',
    cpf: '',
    senha: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const {
      nome,
      email,
      telefone,
      cpf,
      senha } = form;

    api.post('/login', {
      nome,
      email,
      telefone,
      cpf,
      senha
    })
      .then(() => {
        Swal.fire('Sucesso', 'Usuário cadastrado com sucesso!', 'success')
          .then(() => router.push('/'));
      })
      .catch(() => Swal.fire('Erro', 'Não foi possível cadastrar o usuário.', 'error'));
  };
  localStorage.setItem('dadosUsuario', JSON.stringify(form));

  return { form, handleChange, handleRegister };
}
