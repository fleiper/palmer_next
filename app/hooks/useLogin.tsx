'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import api from '../lib/api';

export function useLogin() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', senha: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const { email, senha } = form;

    api.post('/login/', { email, senha })
      .then(response => {
        localStorage.setItem('logged', 'true');
        localStorage.setItem('userName', response.data.nome);
        localStorage.setItem('categoria', response.data.categoria);
        localStorage.setItem('id', response.data.id);
        router.push('/facul');
      })
      .catch(() => Swal.fire('Erro', 'Usuário ou senha incorretos!', 'error'));
  };

  return { form, handleChange, handleLogin };
}
