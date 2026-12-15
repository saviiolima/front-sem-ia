// Fixture de teste: casos que já enganaram o verificador.
// trata a excecao do servidor (não é um pedido para ignorar)
export const A = () => <select />;
export const B = () => <div ref={(e) => guardar(e)} onClick={abrir}>x</div>;
export const C = () => <img onError={() => falhou()} alt="Logo" width={24} height={24} src="/a.png" />;
export const D = () => <div render={<button onClick={abrir} />} />;
// exceção: lista longa, o nativo é mais acessível aqui
export const E = () => <select />;
