export function Footer() {
  return (
    <footer className="border-t border-ink/[0.07] bg-ink text-white" id="locations">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <div>
          <p className="font-display text-xl font-bold">PizzaHub</p>
          <p className="mt-1 text-sm text-white/60">Fresh pizza, made with purpose.</p>
        </div>
        <p className="text-sm text-white/50">© 2026 PizzaHub. All rights reserved.</p>
      </div>
    </footer>
  );
}
