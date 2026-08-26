import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, Sparkles, Lock, Clock, Mail, ExternalLink } from 'lucide-react';

export default function App() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [declined, setDeclined] = useState(false);

  const handleAccept = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setAccepted(true);
    }, 1000);
  };

  const handleDecline = (e: React.MouseEvent) => {
    e.preventDefault();
    setDeclined(true);
  };

  if (accepted) {
    return (
      <main className="min-h-screen bg-[#FBF9F5] text-[#2C302E] font-['Poppins',sans-serif] flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-white border border-[#E8E2D9] rounded-2xl p-8 text-center shadow-lg">
          <div className="w-16 h-16 bg-[#1C2826]/10 text-[#1C2826] rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10 text-[#1C2826]" />
          </div>
          <h2 className="font-['Montserrat',sans-serif] text-2xl font-bold text-[#1C2826] mb-3">
            Kit Adicionado com Sucesso!
          </h2>
          <p className="text-[#4A504D] text-sm leading-relaxed mb-6">
            O <strong>Mapa de Fornecedores Secretos</strong>, a <strong>Calculadora de Precificação</strong> e os <strong>Roteiros de 1ª Venda</strong> foram vinculados à sua compra por apenas <strong>R$ 17,90</strong>.
          </p>
          <div className="bg-[#FBF9F5] p-5 rounded-xl border border-[#E8E2D9] text-left mb-6 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1C2826] font-['Montserrat',sans-serif]">
              <Mail className="w-4 h-4 text-[#C85A32]" />
              <span>Verifique sua caixa de entrada:</span>
            </div>
            <p className="text-xs text-[#5C6460] leading-relaxed">
              Enviamos todos os dados de acesso, links das ferramentas e sua chave de membro diretamente para o seu e-mail cadastrado.
            </p>
          </div>
          <button
            onClick={() => setAccepted(false)}
            className="w-full py-3.5 px-6 bg-[#1C2826] hover:bg-[#2A3B38] text-white font-['Montserrat',sans-serif] font-bold text-sm rounded-xl transition duration-200 shadow-md cursor-pointer"
          >
            Voltar para a Página da Oferta
          </button>
        </div>
      </main>
    );
  }

  if (declined) {
    return (
      <main className="min-h-screen bg-[#FBF9F5] text-[#2C302E] font-['Poppins',sans-serif] flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-white border border-[#E5DFD5] rounded-2xl p-8 sm:p-10 text-center shadow-lg">
          {/* Ícone de Email */}
          <div className="w-16 h-16 bg-[#C85A32]/10 text-[#C85A32] rounded-full flex items-center justify-center mx-auto mb-5">
            <Mail className="w-8 h-8 text-[#C85A32]" />
          </div>

          <h2 className="font-['Montserrat',sans-serif] text-2xl font-bold text-[#1C2826] mb-3 leading-tight">
            Seu Acesso Foi Liberado com Sucesso!
          </h2>

          <p className="text-[#4A504D] text-sm sm:text-base leading-relaxed mb-6">
            Você optou por não adicionar o Kit complementar. O seu acesso ao curso principal <strong className="text-[#1C2826]">Método Incensos Milenares</strong> já está 100% garantido e disponível.
          </p>

          {/* Card de instrução do email */}
          <div className="bg-[#FBF9F5] p-5 sm:p-6 rounded-xl border border-[#E8E2D9] text-left mb-6 space-y-3">
            <h3 className="font-['Montserrat',sans-serif] font-bold text-xs uppercase tracking-wider text-[#C85A32]">
              Passo a Passo para Acessar:
            </h3>
            <ol className="space-y-2.5 text-xs sm:text-sm text-[#4A504D]">
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#1C2826] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">1</span>
                <span>Abra agora o aplicativo do seu <strong>e-mail cadastrado</strong> na compra.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#1C2826] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">2</span>
                <span>Procure pelo e-mail com o assunto <strong>"Seu acesso ao Método Incensos Milenares"</strong>.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#1C2826] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">3</span>
                <span>Clique no link de login para definir sua senha e começar a assistir às aulas.</span>
              </li>
            </ol>
            <div className="pt-2 border-t border-[#EAE4DC] text-[11px] text-[#7A827E]">
              💡 <em>Dica: Caso não encontre em alguns minutos na Caixa de Entrada, confira também na pasta de <strong>Spam</strong> ou <strong>Promoções</strong>.</em>
            </div>
          </div>

          <button
            onClick={() => setDeclined(false)}
            className="w-full py-3.5 px-6 bg-[#1C2826] hover:bg-[#2A3B38] text-white font-['Montserrat',sans-serif] font-bold text-sm rounded-xl transition duration-200 shadow-md cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Entendi, ir para meu e-mail</span>
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#2C302E] font-['Poppins',sans-serif] flex flex-col justify-between selection:bg-[#C85A32]/20 selection:text-[#C85A32]">
      {/* 1. TOPO (Compreensão da Objeção) */}
      <header className="w-full border-b border-[#EAE4DC] bg-[#F4EFE6]/80 py-3.5 px-4 sticky top-0 z-20 backdrop-blur-sm">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-sm text-[#4E5451] font-medium leading-relaxed tracking-tight">
            Tudo bem. Eu entendo perfeitamente que assinaturas não são para todo mundo. <span className="text-[#2C302E] font-semibold">Seu acesso ao Método Principal já está garantido.</span>
          </p>
        </div>
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="max-w-3xl mx-auto w-full px-5 py-8 sm:py-12 flex-1 flex flex-col justify-center">
        
        {/* 2. HERO SECTION */}
        <section className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C85A32]/10 border border-[#C85A32]/20 text-[#C85A32] text-xs font-semibold uppercase tracking-wider mb-4 font-['Montserrat',sans-serif]">
            <Sparkles className="w-3.5 h-3.5" />
            Oferta Especial Única (1-Click)
          </div>

          <h1 className="font-['Montserrat',sans-serif] font-bold text-2xl sm:text-3xl md:text-4xl text-[#C85A32] leading-tight tracking-tight mb-4 max-w-2xl mx-auto">
            Mas antes de você ir, onde você vai comprar suas resinas e ervas sem pagar o triplo do preço?
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-[#4A504D] leading-relaxed max-w-xl mx-auto font-normal">
            Leve o <strong className="text-[#2C302E] font-semibold">Mapa de Fornecedores Secretos</strong> e a <strong className="text-[#2C302E] font-semibold">Calculadora de Precificação</strong> por um pagamento único. <span className="underline decoration-[#C85A32]/40 decoration-2 underline-offset-4">Sem mensalidades.</span>
          </p>
        </section>

        {/* 3. ENTREGÁVEIS (Lista Visual Limpa) */}
        <section className="bg-white/90 border border-[#E5DFD5] rounded-2xl p-5 sm:p-7 shadow-[0_4px_24px_-8px_rgba(44,48,46,0.06)] mb-8">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#F0EBE2]">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6B726F] font-['Montserrat',sans-serif]">
              O que você recebe imediatamente:
            </span>
            <span className="text-xs text-[#C85A32] font-semibold font-['Montserrat',sans-serif] bg-[#C85A32]/10 px-2.5 py-0.5 rounded-md">
              Acesso Vitalício
            </span>
          </div>

          <ul className="space-y-4 sm:space-y-5">
            {/* Item 1 */}
            <li className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#FBF9F5] transition-colors border border-transparent hover:border-[#EAE4DC]">
              <div className="text-2xl p-2 bg-[#F6F2EA] rounded-xl flex-shrink-0 select-none shadow-xs">
                🗺️
              </div>
              <div className="flex-1">
                <h3 className="font-['Montserrat',sans-serif] font-bold text-base text-[#1C2826] leading-snug">
                  Mapa Secreto de Fornecedores
                </h3>
                <p className="text-xs sm:text-sm text-[#525955] mt-0.5 leading-relaxed">
                  Contatos diretos de atacado botânico para comprar resinas puras, gomas, madeiras nobres e ervas selecionadas a preço de fábrica.
                </p>
              </div>
            </li>

            {/* Item 2 */}
            <li className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#FBF9F5] transition-colors border border-transparent hover:border-[#EAE4DC]">
              <div className="text-2xl p-2 bg-[#F6F2EA] rounded-xl flex-shrink-0 select-none shadow-xs">
                📊
              </div>
              <div className="flex-1">
                <h3 className="font-['Montserrat',sans-serif] font-bold text-base text-[#1C2826] leading-snug">
                  Calculadora de Precificação
                </h3>
                <p className="text-xs sm:text-sm text-[#525955] mt-0.5 leading-relaxed">
                  Planilha automatizada para descobrir o custo exato de cada vareta/cone e calcular sua margem de lucro real sem risco de prejuízo.
                </p>
              </div>
            </li>

            {/* Item 3 */}
            <li className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#FBF9F5] transition-colors border border-transparent hover:border-[#EAE4DC]">
              <div className="text-2xl p-2 bg-[#F6F2EA] rounded-xl flex-shrink-0 select-none shadow-xs">
                💬
              </div>
              <div className="flex-1">
                <h3 className="font-['Montserrat',sans-serif] font-bold text-base text-[#1C2826] leading-snug">
                  Roteiros de 1ª Venda
                </h3>
                <p className="text-xs sm:text-sm text-[#525955] mt-0.5 leading-relaxed">
                  Scripts validados de WhatsApp e Instagram para oferecer seus primeiros lotes de incensos artesanais e recuperar seu investimento rápido.
                </p>
              </div>
            </li>
          </ul>
        </section>

        {/* 4. OFERTA E CTA DE 1 CLIQUE */}
        <section className="text-center">
          {/* Ancoragem de Preço */}
          <div className="mb-4">
            <p className="text-sm sm:text-base text-[#59605D] font-medium font-['Poppins',sans-serif]">
              De <span className="line-through text-[#8C9490] font-normal">R$ 47,00</span> por um pagamento único de{' '}
              <strong className="text-2xl sm:text-3xl text-[#1C2826] font-bold font-['Montserrat',sans-serif] inline-block ml-1">
                R$ 17,90
              </strong>
            </p>
            <p className="text-xs text-[#7A827E] mt-1 flex items-center justify-center gap-1">
              <Lock className="w-3 h-3 text-[#1C2826]" /> Cobrança direta e segura no mesmo cartão já cadastrado
            </p>
          </div>

          {/* Botão de Ação */}
          <div className="max-w-xl mx-auto">
            <button
              id="cta-downsell-button"
              onClick={handleAccept}
              disabled={isProcessing}
              className="w-full group relative inline-flex items-center justify-center gap-2 px-6 py-4 sm:py-5 bg-[#1C2826] hover:bg-[#253633] active:scale-[0.99] text-white font-['Montserrat',sans-serif] font-bold text-sm sm:text-base rounded-xl transition-all duration-200 shadow-md hover:shadow-lg cursor-pointer"
            >
              {isProcessing ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processando cobrança segura...
                </span>
              ) : (
                <>
                  <span>🟢 ADICIONAR O KIT POR APENAS R$ 17,90 (PAGO 1X) ➔</span>
                </>
              )}
            </button>
          </div>

          {/* Link de Recusa */}
          <div className="mt-4 max-w-lg mx-auto">
            <button
              id="decline-downsell-button"
              onClick={handleDecline}
              className="text-xs sm:text-xs text-[#7A827E] hover:text-[#C85A32] underline decoration-[#D0C9BE] hover:decoration-[#C85A32] transition-colors leading-relaxed cursor-pointer font-normal p-2"
            >
              Não, obrigado. Prefiro procurar fornecedores por conta própria e pagar mais caro na matéria-prima.
            </button>
          </div>

          {/* Selos de Confiança */}
          <div className="mt-8 pt-6 border-t border-[#EAE4DC] flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-[#7A827E]">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#1C2826]" />
              <span>Garantia Incondicional de 7 Dias</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-[#1C2826]" />
              <span>Transação 100% Criptografada</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#1C2826]" />
              <span>Liberação Imediata</span>
            </div>
          </div>
        </section>

      </main>

      {/* RODAPÉ */}
      <footer className="w-full border-t border-[#EAE4DC] py-4 text-center text-xs text-[#8A918E]">
        <p>© {new Date().getFullYear()} Método Incensos Milenares. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

