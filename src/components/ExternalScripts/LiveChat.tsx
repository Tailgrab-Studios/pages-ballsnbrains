import { useEffect } from "react";

// Adicionar tipos para o LiveChat
declare global {
  interface Window {
    __lc: {
      license: number;
      integration_name: string;
      product_name: string;
      asyncInit?: boolean;
    };
    LiveChatWidget: {
      _q: unknown[];
      _h: unknown | null;
      _v: string;
      on: (...args: unknown[]) => void;
      once: (...args: unknown[]) => void;
      off: (...args: unknown[]) => void;
      get: (...args: unknown[]) => unknown;
      call: (...args: unknown[]) => void;
      init: () => void;
    };
  }
}

const LiveChat = () => {
  useEffect(() => {
    // Verificar se o LiveChat já foi inicializado para evitar carregamentos múltiplos
    if (window.LiveChatWidget) {
      return;
    }

    // Preload do script para otimizar o carregamento
    const preloadLink = document.createElement("link");
    preloadLink.rel = "preload";
    preloadLink.as = "script";
    preloadLink.href = "https://cdn.livechatinc.com/tracking.js";
    document.head.appendChild(preloadLink);

    // Criamos um script para inserir o código do LiveChat
    const livechatScript = document.createElement("script");
    livechatScript.type = "text/javascript";
    livechatScript.async = true; // Garantir que seja assíncrono
    livechatScript.innerHTML = `
      window.__lc = window.__lc || {};
      window.__lc.license = 19266390;
      window.__lc.integration_name = 'manual_channels';
      window.__lc.product_name = 'livechat';
      
      (function(n, t, c) {
        function i(n) {
          return e._h ? e._h.apply(null, n) : e._q.push(n);
        }
        var e = {
          _q: [],
          _h: null,
          _v: '2.0',
          on: function() {
            i(['on', c.call(arguments)]);
          },
          once: function() {
            i(['once', c.call(arguments)]);
          },
          off: function() {
            i(['off', c.call(arguments)]);
          },
          get: function() {
            if (!e._h)
              throw new Error(
                "[LiveChatWidget] You can't use getters before load."
              );
            return i(['get', c.call(arguments)]);
          },
          call: function() {
            i(['call', c.call(arguments)]);
          },
          init: function() {
            var n = t.createElement('script');
            (n.async = !0),
              (n.type = 'text/javascript'),
              (n.src = 'https://cdn.livechatinc.com/tracking.js'),
              t.head.appendChild(n);
          },
        };
        !n.__lc.asyncInit && e.init(),
          (n.LiveChatWidget = n.LiveChatWidget || e);
      })(window, document, [].slice);
    `;

    document.body.appendChild(livechatScript);

    // Cleanup function
    return () => {
      // Remover o script do LiveChat
      if (livechatScript.parentNode) {
        livechatScript.parentNode.removeChild(livechatScript);
      }

      // Remover também o script carregado dinamicamente
      const loadedScript = document.querySelector(
        'script[src="https://cdn.livechatinc.com/tracking.js"]'
      );
      if (loadedScript && loadedScript.parentNode) {
        loadedScript.parentNode.removeChild(loadedScript);
      }

      // Remover o preload link
      if (preloadLink.parentNode) {
        preloadLink.parentNode.removeChild(preloadLink);
      }
    };
  }, []);

  return (
    <noscript>
      <a href="https://www.livechat.com/chat-with/19266390/" rel="nofollow">
        Chat with us
      </a>
      , powered by
      <a
        href="https://www.livechat.com/?welcome"
        rel="noopener nofollow"
        target="_blank"
      >
        LiveChat
      </a>
    </noscript>
  );
};

export default LiveChat;
