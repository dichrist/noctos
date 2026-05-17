export function HeaderLogo() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-10 w-10">
        <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-slate-200" />
        <span className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-slate-200" />
        <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-slate-200" />
        <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-slate-200" />
      </div>
      <div className="leading-none">
        <span className="font-orbitron text-[22px] font-bold block tracking-[0.22em] text-slate-100 uppercase">
          Noctos
        </span>
        <span className="mt-1 font-orbitron block text-[7px] font-bold tracking-[0.18em] text-slate-400 uppercase">
          Veja tudo. Saiba tudo.
        </span>
      </div>
    </div>
  );
}
