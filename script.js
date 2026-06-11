 // Funções para abrir e fechar a foto em tela cheia
        function openLightbox(imageSrc, captionText) {
            const lightbox = document.getElementById('lightbox');
            const lightboxImg = document.getElementById('lightbox-img');
            const lightboxCaption = document.getElementById('lightbox-caption');

            // No código real, comente a linha abaixo e descomente a seguinte para usar suas fotos de verdade
            // lightboxImg.src = imageSrc; 
            lightboxImg.src = event.target.src; // Usa a própria imagem do placeholder por enquanto
            
            lightboxCaption.innerText = captionText;
            lightbox.classList.add('active');
            
            // Impede o scroll da página de fundo enquanto a foto tá aberta
            document.body.style.overflow = 'hidden'; 
        }

        function closeLightbox() {
            const lightbox = document.getElementById('lightbox');
            lightbox.classList.remove('active');
            // Libera o scroll de volta
            document.body.style.overflow = 'auto'; 
        }

        // Fecha o lightbox se ela clicar fora da imagem
        document.getElementById('lightbox').addEventListener('click', function(e) {
            if (e.target !== document.getElementById('lightbox-img')) {
                closeLightbox();
            }
        });

        // Função para abrir e fechar a cartinha
        function toggleLetter() {
            const letter = document.getElementById('letterText');
            const btn = document.getElementById('toggleLetterBtn');
            
            letter.classList.toggle('show');
            
            // Muda o texto do botão quando clica
            if (letter.classList.contains('show')) {
                btn.innerHTML = 'Fechar mensagem 💌';
            } else {
                btn.innerHTML = 'Ler uma mensagem especial 💌';
            }
            
            // Rola a página um pouco para baixo para a carta ficar visível
            setTimeout(() => {
                if(letter.classList.contains('show')){
                    window.scrollBy({ top: 200, behavior: 'smooth' });
                }
            }, 300);
        }