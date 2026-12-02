// Fixture de teste: código dentro do padrão. O verificador não deve acusar nada.
export function Card() {
  return (
    <section className="p-4 rounded-lg gap-2 transition-colors">
      <button type="button" className="p-2">
        Salvar ficha
      </button>
      <img src="/logo.png" alt="Logo do produto" width={24} height={24} />
    </section>
  );
}
