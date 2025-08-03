import React, { useState } from 'react';
import './login.css';

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function validateEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
  }

  function validate() {
    const newErrors = {};
    if (!validateEmail(formData.email.trim())) {
      newErrors.email = 'Por favor, insira um email válido.';
    }
    if (formData.password.length < 6) {
      newErrors.password = 'A senha deve ter pelo menos 6 caracteres.';
    }
    return newErrors;
  }

  function setCookie(name, value, seconds) {
    const expires = new Date(Date.now() + seconds * 1000).toUTCString();
    document.cookie = `${name}=${value}; path=/; expires=${expires}; SameSite=Strict`;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);

      try {
        const response = await fetch('http://localhost:4000/user/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: formData.email.trim(),
            password: formData.password
          })
        });

        const data = await response.json();

        if (!response.ok) {
          alert('Erro: ' + (data.message || 'Erro desconhecido'));
        } else {
          setCookie('jwt', data.token, 60 * 60); 
          alert('Login realizado com sucesso!');
          window.location.href = '/';
        }
      } catch (error) {
        alert('Erro ao conectar com o servidor.');
        console.error(error);
      } finally {
        setIsSubmitting(false);
      }
    }
  }

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <h2>Login</h2>

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Seu email"
          value={formData.email}
          onChange={handleChange}
          required
          disabled={isSubmitting}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <label>Senha</label>
        <input
          type="password"
          name="password"
          placeholder="Sua senha"
          value={formData.password}
          onChange={handleChange}
          style={{ marginBottom: '30px' }}
          required
          disabled={isSubmitting}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <button type="submit" className="submit-button" disabled={isSubmitting}>
          {isSubmitting ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </div>
  );
}
