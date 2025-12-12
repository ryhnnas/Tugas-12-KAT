import { useState } from 'react'
import './App.css'

function App() {
  // Kita buat data statis (langsung di sini, tanpa backend)
  const dataDiri = {
    nama: "Kelompok 12 IF-47-GABUP.02",
    pesan: "Ini adalah Web Statis yang di deploy menggunakan vercell.",
    kampus: "Universitas Telkom",
    message: "Yippiiiee tugas 12 beres",
    tanggal: new Date().toLocaleDateString()
  };

  return (
    <div style={{ textAlign: 'center', fontFamily: 'Arial, sans-serif', padding: '50px' }}>
      <h1>Tugas PaaS</h1>
      
      <div style={{ 
        border: '2px solid #61dafb', 
        borderRadius: '15px', 
        padding: '30px', 
        backgroundColor: '#282c34',
        color: 'white',
        maxWidth: '500px',
        margin: '20px auto',
        boxShadow: '0 8px 16px rgba(0,0,0,0.2)'
      }}>
        <h2 style={{ color: '#61dafb' }}>Halo, Selamat Datang! 👋</h2>
        <hr style={{ border: '1px solid #555' }}/>
        
        <p style={{ fontSize: '1.2em' }}><strong>Kelompok:</strong> {dataDiri.nama}</p>
        <p><strong>Status:</strong> {dataDiri.pesan}</p>
        <p><strong>Kampus:</strong> {dataDiri.kampus}</p>
        <p><strong>Pesan:</strong> {dataDiri.message}</p>
        
        <div style={{ marginTop: '20px', fontSize: '0.8em', color: '#aaa' }}>
          Di-deploy menggunakan: <strong>Vercel.com</strong> <br/>
          Pada tanggal: {dataDiri.tanggal}
        </div>
      </div>
    </div>
  )
}

export default App