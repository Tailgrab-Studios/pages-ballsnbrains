import { useEffect } from 'react';

// Adicionar tipos para o Clarity
declare global {
    interface Window {
        clarity: (...args: unknown[]) => void;
    }
}

const Clarity = () => {
    useEffect(() => {
        // Configuração do Microsoft Clarity usando uma abordagem mais segura para TypeScript
        const clarityScript = document.createElement('script');
        clarityScript.type = 'text/javascript';
        clarityScript.async = true;
        clarityScript.innerHTML = `
      (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "sye47l84ob");
    `;

        document.head.appendChild(clarityScript);

        // Cleanup function
        return () => {
            // Remover o script do Clarity
            if (clarityScript.parentNode) {
                clarityScript.parentNode.removeChild(clarityScript);
            }

            // Remover também o script carregado dinamicamente
            const loadedScript = document.querySelector('script[src^="https://www.clarity.ms/tag/"]');
            if (loadedScript && loadedScript.parentNode) {
                loadedScript.parentNode.removeChild(loadedScript);
            }
        };
    }, []);

    // Este componente não renderiza nada visível
    return null;
};

export default Clarity;