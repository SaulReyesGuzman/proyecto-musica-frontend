"use client";
import { useState } from 'react';
import api from '../../lib/api';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react'; 

export default function Register() {
  const router = useRouter();
  
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'artist'
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/register', form);
      
      alert('¡Cuenta creada con éxito!');
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));

      router.push('/');
      
    } catch (error) {
      console.error(error);
      alert('Error al registrarse. El correo podría estar repetido.');
    }
  };

  return (
    <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(-45deg, #000000, #1a1a1a, #04180bff, #09210fff)',
        backgroundSize: '400% 400%',
        animation: 'gradientBG 15s ease infinite',
        color: 'white'
    }}>
      
      <style jsx global>{`
        @keyframes gradientBG {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      <div style={{ 
          padding: '40px', 
          maxWidth: '380px', /* 👈 1. LO HICIMOS MÁS ANGOSTO (antes 450px) */
          width: '100%',
          background: 'rgba(0,0,0,0.75)',
          borderRadius: '16px',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          border: '1px solid rgba(255,255,255,0.1)'
      }}>
        
        <h1 style={{textAlign: 'center', marginBottom: '10px', fontSize: '2rem'}}>Crear Cuenta 🎤</h1>
        <p style={{textAlign: 'center', color: '#b3b3b3', marginBottom: '30px'}}>Únete a MiMusic gratis</p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          
          <input 
            type="text" name="name" placeholder="Nombre Completo" 
            onChange={handleChange} required 
            /* 👇 2. REDUCIMOS EL PADDING A 10px PARA QUE SEAN MÁS FINOS */
            style={{ padding: '10px', borderRadius: '5px', border: 'none', background: '#333', color: 'white' }}
          />
          
          <input 
            type="email" name="email" placeholder="Correo Electrónico" 
            onChange={handleChange} required 
            style={{ padding: '10px', borderRadius: '5px', border: 'none', background: '#333', color: 'white' }}
          />
          
          {/* Wrapper de la contraseña */}
          <div style={{position: 'relative', width: '100%'}}>
            <input 
              type={showPassword ? "text" : "password"} 
              name="password" 
              placeholder="Contraseña" 
              onChange={handleChange} 
              required 
              style={{ 
                padding: '10px', /* Mismo padding fino */
                borderRadius: '5px', 
                border: 'none', 
                background: '#333', 
                color: 'white',
                width: '100%', /* Ocupa todo el espacio del wrapper */
                boxSizing: 'border-box' /* Asegura que el padding no rompa el ancho */
              }}
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: '#b3b3b3',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center'
              }}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: '5px'}}>
            <label style={{fontSize: '14px', color: '#b3b3b3'}}>¿Qué tipo de usuario quieres ser?</label>
            <select 
              name="role"
              onChange={handleChange} 
              value={form.role}
              style={{ padding: '10px', borderRadius: '5px', border: 'none', background: '#333', color: 'white', cursor: 'pointer' }}
            >
              <option value="artist">Soy Artista (Subir música)</option>
              <option value="user">Soy Oyente (Solo escuchar)</option>
              <option value="admin">Soy Administrador</option>
            </select>
          </div>

          <button type="submit" style={{ padding: '12px', borderRadius: '25px', background: '#114824ff', border: 'none', color: 'white', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px', marginTop: '10px', transition: 'transform 0.1s' }}>
            Registrarme
          </button>

          <p style={{textAlign: 'center', marginTop: '15px', color: '#b3b3b3', fontSize: '14px'}}>
             ¿Ya tienes cuenta? <br/>
             <Link href="/login" style={{color: 'white', textDecoration: 'underline', fontWeight: 'bold'}}>
               Inicia Sesión aquí
             </Link>
           </p>

        </form>
      </div>
    </div>
  );
}