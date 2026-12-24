// Class lists shared by the pieces of Sqysh's menu. The colors are the
// frost tokens set by .sqysh-ice in globals.css.
export const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-accent";
export const sqyshEyebrow =
  "text-[10px] font-semibold uppercase tracking-label text-accent";
export const sqyshOption = `group flex w-full items-center gap-3 border border-border px-3 py-2.5 text-left text-sm text-foreground transition-[color,background-color,border-color,transform] hover:border-accent hover:bg-background active:scale-[0.98] ${focusRing}`;
export const sqyshField = `w-full border border-border bg-background px-3 py-2 text-base text-foreground placeholder:text-muted sm:text-sm ${focusRing}`;
