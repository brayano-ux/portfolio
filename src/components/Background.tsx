export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <div
        className="absolute -left-32 top-1/4 h-[500px] w-[500px] rounded-full opacity-30 blur-[120px]"
        style={{ background: "var(--glow-cyan)", animation: "pulse-glow 6s ease-in-out infinite" }}
      />
      <div
        className="absolute -right-32 top-1/2 h-[400px] w-[400px] rounded-full opacity-25 blur-[100px]"
        style={{ background: "var(--glow-violet)", animation: "pulse-glow 8s ease-in-out infinite 1s" }}
      />
      <div
        className="absolute bottom-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full opacity-20 blur-[80px]"
        style={{ background: "rgba(251, 191, 36, 0.15)" }}
      />
    </div>
  );
}
