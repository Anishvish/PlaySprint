import Image from "next/image";

export function BrandLogo({
  size = 44,
  withWordmark = true
}: {
  size?: number;
  withWordmark?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <Image
        src="/logo-playsprint.svg"
        alt="PlaySprint logo"
        width={size}
        height={size}
        priority
        className="rounded-2xl shadow-lg shadow-glow/20"
      />
      {withWordmark ? (
        <div>
          <p className="font-display text-lg font-bold tracking-tight">PlaySprint</p>
          <p className="text-xs text-white/60">1-minute games. Daily hooks.</p>
        </div>
      ) : null}
    </div>
  );
}
