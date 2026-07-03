import logo from "@/assets/logo.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img
        src={logo}
        alt="BG Rem logo"
        className="h-8 w-8 object-contain drop-shadow-[0_0_12px_rgba(255,255,255,0.25)]"
      />
      <span className="text-[15px] font-semibold tracking-tight text-gradient-silver">
        BG Rem
      </span>
    </div>
  );
}
