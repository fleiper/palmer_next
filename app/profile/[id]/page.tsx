'use client';
import React, { useEffect, useState, use } from 'react';
import '../profile.css'; // Importa o CSS externo
import api from '@/app/lib/api';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';

export default function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const [foto, setFoto] = useState<string | null>(null);

  const [form, setForm] = useState({
    nome: '',
    email: '',
    telefone: '',
    cpf: '',
    senha: '',
    foto: ''
  });
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const streamRef = React.useRef<MediaStream | null>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await api.get(`/login/${id}`);
        setForm(response.data);
        // if backend returns foto path, show it
        if (response.data && response.data.foto) {
          setFoto(response.data.foto);
        }
        setLoading(false);
      } catch (error) {
        Swal.fire('Erro', 'Usuário não encontrado', 'error').then(() => router.push('/facul'));
        setLoading(false);
      }
    };

    if (id) {
      fetchUserData();
    }
  }, [id, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      await api.put(`/login/${id}`, form);
      Swal.fire('Sucesso', 'Dados atualizados com sucesso!', 'success');
      setIsEditing(false);
    } catch (error) {
      Swal.fire('Erro', 'Erro ao atualizar os dados', 'error');
    }
  };
  

  const handleFotoChange = async (event: any) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // show local preview immediately
    const localUrl = URL.createObjectURL(file);
    setFoto(localUrl);

    setUploading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string; // data:<mime>;base64,...
      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ filename: file.name, data: base64 }),
        });
        const json = await res.json();
        if (res.ok && json.path) {
          // use public path returned by the API
          setFoto(json.path);
          setForm(prev => ({ ...prev, foto: json.path }));
        } else {
          Swal.fire('Erro', 'Falha no upload da imagem', 'error');
        }
      } catch (err) {
        Swal.fire('Erro', 'Falha no upload da imagem', 'error');
      } finally {
        setUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const abrirCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } } 
      });
      streamRef.current = stream;
      setCameraActive(true);
      
      // aguardar elemento de vídeo ser montado e pronto para receber stream
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play();
          };
        }
      }, 100);
    } catch (err) {
      Swal.fire('Erro', 'Não foi possível acessar a câmera', 'error');
      console.error('Camera error:', err);
    }
  };

  const fecharCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  const capturarFoto = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const context = canvasRef.current.getContext('2d');
    if (!context) return;

    // aguardar vídeo carregar se necessário
    if (video.videoWidth === 0 || video.videoHeight === 0) {
      await new Promise(resolve => {
        const checkReady = () => {
          if (video.videoWidth > 0 && video.videoHeight > 0) {
            resolve(null);
          } else {
            requestAnimationFrame(checkReady);
          }
        };
        checkReady();
      });
    }

    // definir canvas como quadrado (300x300 para captura circular)
    const size = 300;
    canvasRef.current.width = size;
    canvasRef.current.height = size;

    // desenhar video no canvas com crop circular
    const videoAspect = video.videoWidth / video.videoHeight;
    const canvasAspect = 1; // quadrado

    let sx, sy, sWidth, sHeight;
    
    if (videoAspect > canvasAspect) {
      // vídeo é mais largo que quadrado, crop horizontal
      sHeight = video.videoHeight;
      sWidth = sHeight * canvasAspect;
      sx = (video.videoWidth - sWidth) / 2;
      sy = 0;
    } else {
      // vídeo é mais alto, crop vertical
      sWidth = video.videoWidth;
      sHeight = sWidth / canvasAspect;
      sx = 0;
      sy = (video.videoHeight - sHeight) / 2;
    }

    // desenhar imagem no canvas
    context.drawImage(video, sx, sy, sWidth, sHeight, 0, 0, size, size);

    // aplicar máscara circular
    context.globalCompositeOperation = 'destination-in';
    context.beginPath();
    context.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    context.fill();
    context.globalCompositeOperation = 'source-over';

    // get base64 from canvas
    const base64 = canvasRef.current.toDataURL('image/jpeg', 0.95);

    // show preview
    setFoto(base64);
    fecharCamera();

    // upload
    setUploading(true);
    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename: `camera-${Date.now()}.jpg`, data: base64 }),
      });
      const json = await res.json();
      if (res.ok && json.path) {
        setFoto(json.path);
        setForm(prev => ({ ...prev, foto: json.path }));
        Swal.fire('Sucesso', 'Foto capturada e salva com sucesso!', 'success');
      } else {
        Swal.fire('Erro', 'Falha no upload da foto', 'error');
      }
    } catch (err) {
      Swal.fire('Erro', 'Falha no upload da foto', 'error');
    } finally {
      setUploading(false);
    }
  };

  return (
    <main className="main-container">
      <section className="pagina">

        {/* Modal de Câmera */}
        {cameraActive && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            gap: 16
          }}>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              style={{
                width: 300,
                height: 300,
                borderRadius: 8,
                backgroundColor: '#000',
                objectFit: 'cover'
              }}
            />
            <canvas
              ref={canvasRef}
              style={{ display: 'none' }}
            />
            <div style={{ display: 'flex', gap: 16 }}>
              <button
                onClick={capturarFoto}
                style={{
                  padding: '10px 24px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: 6,
                  cursor: 'pointer',
                  fontSize: 16,
                  fontWeight: 600
                }}
              >
                Capturar Foto
              </button>
              <button
                onClick={fecharCamera}
                style={{
                  padding: '10px 24px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: 6,
                  cursor: 'pointer',
                  fontSize: 16,
                  fontWeight: 600
                }}
              >
                Cancelar
              </button>
            </div>
          </div>
        )}

        {/* Lado Esquerdo: Avatar e Botões */}
        <div className="sidebar">
          <div className="avatar-wrapper">
            <div className="avatar-wrapper">

              <label htmlFor="foto-input">
                <img
                  src={foto || "/avatar-padrao.png"}
                  className="avatar-icon"
                  alt="Foto de perfil"
                  style={{ cursor: "pointer" }}
                />
              </label>
              

              {uploading && (
                <div style={{ marginTop: 8, fontSize: 12, color: '#555' }}>Enviando imagem...</div>
              )}

              <input
                id="foto-input"
                type="file"
                accept="image/*"
                onChange={handleFotoChange}
                style={{ display: "none" }}
              />
              
            </div>
            
          </div>
          <button className="btn-action" onClick={() => abrirCamera()}>
  Tirar Foto
</button>

          <div className="actions">
            <button
              className="btn-action"
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            >
              {isEditing ? 'SALVAR' : 'EDITAR'}
            </button>
            {isEditing && (
              <button
                className="btn-action"
                onClick={() => setIsEditing(false)}
                style={{ color: '#999' }}
              >
                CANCELAR
              </button>
            )}
            <a href="/facul" className="btn-action">SAIR</a>
          </div>
        </div>

        {/* Lado Direito: Informações */}
        <div className="content">
          <h1 className="title">Informações pessoais</h1>

          {loading ? (
            <p>Carregando dados...</p>
          ) : isEditing ? (
            <form className="info-list" onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
              <div className="form-group">
                <label><strong>Nome:</strong></label>
                <input
                  type="text"
                  name="nome"
                  value={form.nome}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label><strong>Email:</strong></label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label><strong>Telefone:</strong></label>
                <input
                  type="tel"
                  name="telefone"
                  value={form.telefone}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label><strong>CPF:</strong></label>
                <input
                  type="text"
                  name="cpf"
                  value={form.cpf}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label><strong>Senha:</strong></label>
                <input
                  type="password"
                  name="senha"
                  value={form.senha}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </form>
          ) : (
            <div className="info-list">
              <p className="info-item"><strong>Nome:</strong> {form.nome}</p>
              <p className="info-item"><strong>Email:</strong> {form.email}</p>
              <p className="info-item"><strong>Telefone:</strong> {form.telefone}</p>
              <p className="info-item"><strong>CPF:</strong> {form.cpf}</p>
              <p className="info-item"><strong>Senha:</strong> {'*'.repeat(form.senha?.length || 0)}</p>
            </div>
          )}
        </div>

      </section>
    </main>
  );
}