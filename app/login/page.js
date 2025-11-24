"use client";
import { useState } from 'react';
import api from '../../lib/api';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/login', form);
      
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      window.location.href = "/"; 

    } catch (error) {
      alert('Credenciales incorrectas');
    }
  };

  return (
    <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        // 👇👇 AQUÍ ESTÁ LA MAGIA DEL FONDO 👇👇
        background: 'linear-gradient(-45deg, #000000, #1a1a1a, #071d0eff, #081e0dff)',
        backgroundSize: '400% 400%',
        animation: 'gradientBG 15s ease infinite',
        color: 'white'
    }}>
      
      {/* Estilos globales para la animación (Pégalo aquí mismo) */}
      <style jsx global>{`
        @keyframes gradientBG {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      <div style={{ 
          padding: '50px', 
          maxWidth: '450px', 
          width: '100%',
          background: 'rgba(0,0,0,0.75)', /* Caja semitransparente */
          borderRadius: '16px',
          backdropFilter: 'blur(10px)', /* Efecto vidrio */
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          border: '1px solid rgba(255,255,255,0.1)'
      }}>
        
        <h1 style={{textAlign: 'center', marginBottom: '30px', fontSize: '2.5rem'}}>MiMusic 🎧</h1>
        <h2 style={{textAlign: 'center', marginBottom: '20px'}}>Iniciar Sesión 🔐</h2>
        
        {/* ... AQUÍ SIGUE TU FORMULARIO IGUAL QUE ANTES ... */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
           {/* (Copia aquí tus inputs y botones que ya tenías) */}
           <input 
             type="email" name="email" placeholder="Correo Electrónico" 
             onChange={handleChange} required 
             style={{ padding: '12px', borderRadius: '5px', border: 'none', background: '#333', color: 'white' }}
           />
           
           <input 
             type="password" name="password" placeholder="Contraseña" 
             onChange={handleChange} required 
             style={{ padding: '12px', borderRadius: '5px', border: 'none', background: '#333', color: 'white' }}
           />

           <button type="submit" style={{ padding: '12px', borderRadius: '25px', background: '#0c421fff', border: 'none', color: 'white', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px', marginTop: '10px', transition: 'transform 0.1s' }}>
             Entrar
           </button>

           <p style={{textAlign: 'center', marginTop: '15px', color: '#b3b3b3', fontSize: '14px'}}>
             ¿No tienes cuenta? <br/>
             <Link href="/register" style={{color: 'white', textDecoration: 'underline', fontWeight: 'bold'}}>
               Regístrate y elige tu Rol aquí
             </Link>
           </p>
        </form>

        <div style={{ 
            marginTop: '40px', 
            borderTop: '1px solid rgba(255,255,255,0.2)', 
            paddingTop: '20px', 
            textAlign: 'center',
            color: '#ccc'
        }}>
          <p style={{ fontStyle: 'italic', fontSize: '14px', marginBottom: '5px' }}>
            "Puso en mi boca un cántico nuevo, <br/>
            un himno de alabanza a nuestro Dios."
          </p>
          <span style={{ fontWeight: 'bold', fontSize: '12px', color: '#40b040ff' }}>
            — Salmos 40:3
          </span>
        </div>

      </div>
    </div>
  );
}