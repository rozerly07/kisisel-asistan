/** Güneş tozunun tek bir tanesi: bir kez çizilir, sonra çoğaltılır. */
export function dustGrain(core: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const glow = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, core);
  glow.addColorStop(0.14, "rgba(255,214,94,.95)");
  glow.addColorStop(0.36, "rgba(255,199,46,.24)");
  glow.addColorStop(1, "rgba(255,199,46,0)");
  g.fillStyle = glow;
  g.fillRect(0, 0, 64, 64);
  return c;
}
