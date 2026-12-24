import { rad } from "./math";
import type { Tent, TentId } from "./tentacle";

type Limb = {
  base?: number;
  curl?: number;
  len?: number;
  thick?: number;
  bulge?: number;
  tone?: number;
};

// The moves' tentacle vocabulary: pose one, kick it, ripple it, or flail them all. Split out of rig.ts.
export const createLimbs = (T: Record<TentId, Tent>, tents: Tent[]) => ({
  limb(id: TentId, o: Limb) {
    const t = T[id];
    if (o.tone !== undefined) t.tone = o.tone;
    if (o.base !== undefined) t.base = rad(o.base);
    if (o.curl !== undefined) t.curl = rad(o.curl);
    if (o.len !== undefined) t.len.t = o.len;
    if (o.thick !== undefined) t.thick.t = o.thick;
    if (o.bulge !== undefined) t.bulge.t = o.bulge;
  },
  kick(id: TentId, { len = 0, thick = 0 }: { len?: number; thick?: number }) {
    T[id].len.v += len;
    T[id].thick.v += thick;
  },
  ripple(id: TentId, deg: number) {
    T[id].wave.x = rad(deg);
  },
  flail(strength: number) {
    tents.forEach((t, n) =>
      t.av.forEach(
        (_, i) =>
          (t.av[i] += (Math.random() - 0.5) * strength + (n % 2 ? 4 : -4)),
      ),
    );
  },
});
