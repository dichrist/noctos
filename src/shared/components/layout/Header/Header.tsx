import { HeaderLogo } from "./HeaderLogo";

export function Header() {
  return (
    <header className="w-full border-b border-zinc-800 pt-5 pb-5">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <HeaderLogo></HeaderLogo>
      </div>
    </header>
  );
}
