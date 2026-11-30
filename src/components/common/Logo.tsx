interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      {/* Gambar Logo P2R */}
      <img
        src="/images/P2R.jpeg"
        alt="P2R Putra Perintis Rental"
        className="h-11 w-11 shrink-0 rounded-xl object-cover border border-white/10 shadow-md"
      />

      {/* Teks Perusahaan di Sebelah Logo */}
      <div className="flex flex-col">
        <span className="text-sm font-extrabold tracking-wider text-white sm:text-base leading-tight">
          PUTRA PERINTIS
        </span>
        <span className="text-[10px] font-semibold tracking-widest text-[#F7B72C] sm:text-xs">
          HEAVY EQUIPMENT RENTAL
        </span>
      </div>
    </div>
  );
}
