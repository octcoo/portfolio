export function GradientMesh({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`} aria-hidden="true">
      <div className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 animate-drift rounded-full bg-accent/20 blur-[80px]" />
      <div className="absolute left-[30%] top-[60%] h-[45%] w-[45%] animate-drift-slow rounded-full bg-accent-muted/25 blur-[70px]" />
      <div className="absolute left-[65%] top-[20%] h-[35%] w-[35%] animate-drift rounded-full bg-accent-soft blur-[60px]" style={{ animationDelay: "-6s" }} />
    </div>
  );
}
