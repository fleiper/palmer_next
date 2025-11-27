import Link from 'next/link';
/* 1. Importando os novos ícones aqui */
import { 
  FaFacebookF, 
  FaInstagram, 
  FaLinkedinIn, 
  FaYoutube, 
  FaWhatsapp, 
  FaMapMarkerAlt, 
  FaEnvelope, 
  FaPhone 
} from 'react-icons/fa';
 
const Footer = () => {
  return (
<footer className="bg-[#2c3e50] text-gray-300 pt-16 pb-8 mt-20 font-sans">
<div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Coluna 1: Sobre */}
<div>
<h3 className="text-white text-lg font-bold uppercase tracking-wide mb-4">
            Sobre a Palmer
<div className="w-12 h-1 bg-[#82d8f6] mt-2 rounded"></div>
</h3>
<p className="leading-relaxed text-sm text-gray-400 mb-6">
            Conectando você às melhores instituições de ensino de Itapetininga. 
            Seu futuro profissional começa com a escolha certa.
</p>
          {/* Ícones Sociais */}
<div className="flex gap-3 flex-wrap">
            {[
              { Icon: FaFacebookF, url: 'https://www.facebook.com/share/v/1HHpX48dvQ/' },
              { Icon: FaInstagram, url: 'https://www.instagram.com/palmer_jgt/' },
              { Icon: FaYoutube, url: 'https://www.youtube.com/@PalmerJGT' }
            ].map((item, index) => (
<button
                key={index}
                onClick={() => window.open(item.url, '_blank')}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transition-all hover:bg-[#82d8f6] hover:text-[#2c3e50] hover:-translate-y-1 cursor-pointer border-none"
>
<item.Icon size={18} />
</button>
            ))}
</div>
</div>
 
        {/* Coluna 2: Navegação */}
<div>
<h3 className="text-white text-lg font-bold uppercase tracking-wide mb-4">
            Navegação
<div className="w-12 h-1 bg-[#82d8f6] mt-2 rounded"></div>
</h3>
<ul className="space-y-3">
  {[
    { label: 'Faculdades Parceiras', href: '#cards' },
    { 
      label: 'Fale Conosco (WhatsApp)', 
      href: 'https://api.whatsapp.com/send/?phone=15996026913&text=Olá! Tenho interesse.&type=phone_number&app_absent=0',
      external: true
    }
  ].map((item) => (
    <li key={item.label}>
      <a
        href={item.href}
        {...(item.external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className="hover:text-[#a81b1b] hover:underline transition-all"
      >
        {item.label}
      </a>
    </li>
  ))}
</ul>
</div>
 
        {/* Coluna 3: Contato */}
<div>
<h3 className="text-white text-lg font-bold uppercase tracking-wide mb-4">
            Contato
<div className="w-12 h-1 bg-[#82d8f6] mt-2 rounded"></div>
</h3>
<ul className="space-y-4">
<li className="flex items-center gap-3 group">
<FaMapMarkerAlt className="text-[#82d8f6]" />
<span className="group-hover:text-white transition-colors">Itapetininga, SP</span>
</li>
<li className="flex items-center gap-3 group">
<FaEnvelope className="text-[#82d8f6]" />
<span className="group-hover:text-white transition-colors">contato@palmer.com.br</span>
</li>
<li className="flex items-center gap-3 group">
<FaPhone className="text-[#82d8f6]" />
<span className="group-hover:text-white transition-colors">(15) 99602-6913</span>
</li>
</ul>
</div>
</div>
 
      {/* Copyright */}
<div className="border-t border-white/10 mt-12 pt-6 text-center text-sm text-gray-500">
<p>&copy; {new Date().getFullYear()} Palmer. Todos os direitos reservados.</p>
</div>
</footer>
  );
};
 
export default Footer;