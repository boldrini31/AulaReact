import React, { useState } from 'react';
import './signup.css';

export default function SignUp() {
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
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
    const name = (formData.firstName + ' ' + formData.lastName).trim();

    if (!validateEmail(formData.email.trim())) {
      newErrors.email = 'Por favor, insira um email válido.';
    }
    if (!name) {
      newErrors.name = 'Nome completo é obrigatório.';
    }
    if (formData.password.length < 6) {
      newErrors.password = 'Senha deve ter pelo menos 6 caracteres.';
    }
    return newErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);

      const payload = {
        email: formData.email.trim(),
        name: (formData.firstName + ' ' + formData.lastName).trim(),
        password: formData.password
      };

      try {
        const response = await fetch('http://localhost:4000/user', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          const errorData = await response.json();
          alert('Erro: ' + (errorData.message || 'Erro desconhecido'));
        } else {
          alert('Conta criada com sucesso!');
          setFormData({ email: '', firstName: '', lastName: '', password: '' });
          setErrors({});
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
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleSubmit} noValidate>
        <h2>Create your account</h2>
        <p className="signin-text">
          Already has an account? <a href="/login">Login</a>
        </p>

        <label>Email address</label>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          disabled={isSubmitting}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <div className="name-fields">
          <div>
            <label>First Name</label>
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              required
              disabled={isSubmitting}
            />
          </div>
          <div>
            <label>Last Name</label>
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              required
              disabled={isSubmitting}
            />
          </div>
        </div>
        {errors.name && <p className="error">{errors.name}</p>}

        <label>Password</label>
        <input
          type="password"
          name="password"
          style={{ marginBottom: '30px' }}
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          disabled={isSubmitting}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <button type="submit" className="submit-button" disabled={isSubmitting}>
          {isSubmitting ? 'Criando conta...' : 'Create account'}
        </button>
      </form>
    </div>
  );
}
