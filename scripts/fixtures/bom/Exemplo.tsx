// Fixture de teste: código dentro do padrão. O verificador não deve acusar nada.
export function Card() {
  return (
    <section className="p-4 md:px-6 -mt-2 mx-auto gap-2 w-3 h-5 top-3 grid-cols-3 p-px rounded-lg transition-colors">
      <button type="button" className="p-2">
        Salvar ficha
      </button>
      <img src="/logo.png" alt="Logo do produto" width={24} height={24} />
    </section>
  );
}
