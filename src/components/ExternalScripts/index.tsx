import LiveChat from './LiveChat';
import Clarity from './Clarity';

// Exportando componentes individualmente
export { LiveChat, Clarity };

// Componente para scripts que devem ser carregados no head
export const HeadScripts = () => {
    return <Clarity />;
};

// Componente para scripts que devem ser carregados no body
export const BodyScripts = () => {
    return <LiveChat />;
};
