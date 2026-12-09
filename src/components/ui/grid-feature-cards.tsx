import { cn } from '@/lib/utils';
import React from 'react';

export type FeatureType = {
	title: string;
	icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
	description: string;
};

export type FeatureCardProps = React.ComponentProps<'div'> & {
	feature: FeatureType;
};

// Deterministic pattern matrix to ensure zero hydration mismatch & Next.js 16 prerender safety
const STATIC_PATTERNS: number[][][] = [
  [[7, 2], [8, 4], [9, 1], [7, 5], [10, 3]],
  [[8, 1], [9, 3], [7, 4], [10, 2], [8, 5]],
  [[9, 2], [7, 3], [10, 4], [8, 1], [9, 5]],
  [[7, 1], [10, 3], [8, 2], [9, 4], [7, 5]],
  [[10, 1], [8, 3], [9, 2], [7, 4], [10, 5]],
  [[8, 2], [7, 4], [10, 1], [9, 3], [8, 5]],
];

function getPatternForIndex(seed?: string | number): number[][] {
  if (typeof seed === 'number') {
    return STATIC_PATTERNS[Math.abs(seed) % STATIC_PATTERNS.length];
  }
  if (typeof seed === 'string') {
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash << 5) - hash + seed.charCodeAt(i);
      hash |= 0;
    }
    return STATIC_PATTERNS[Math.abs(hash) % STATIC_PATTERNS.length];
  }
  return STATIC_PATTERNS[0];
}

export function FeatureCard({ feature, className, ...props }: FeatureCardProps) {
	const [p, setP] = React.useState<number[][]>(() => getPatternForIndex(feature.title));

	React.useEffect(() => {
		// Can safely generate random client-side pattern after mount without prerender warnings
		setP(genRandomPattern());
	}, []);

	return (
		<div
			className={cn(
				'group relative overflow-hidden rounded-2xl border border-white/80 p-7',
				'bg-white/45 backdrop-blur-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04),inset_0_1px_1px_rgba(255,255,255,0.9)]',
				'transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-white/75 hover:shadow-[0_20px_40px_-15px_rgba(99,102,241,0.15),inset_0_2px_4px_rgba(255,255,255,0.95)]',
				className
			)}
			{...props}
		>
			<div className="pointer-events-none absolute top-0 left-1/2 -mt-2 -ml-20 h-full w-full [mask-image:linear-gradient(white,transparent)]">
				<div className="from-foreground/5 to-foreground/1 absolute inset-0 bg-gradient-to-r [mask-image:radial-gradient(farthest-side_at_top,white,transparent)] opacity-100">
					<GridPattern
						width={20}
						height={20}
						x="-12"
						y="4"
						squares={p}
						className="fill-foreground/5 stroke-foreground/25 absolute inset-0 h-full w-full mix-blend-overlay transition-opacity duration-300 group-hover:opacity-80"
					/>
				</div>
			</div>
			{/* Icon with subtle glass highlight badge */}
			<div className="relative z-10 inline-flex items-center justify-center rounded-xl bg-gradient-to-b from-white/90 to-white/40 p-2.5 shadow-sm ring-1 ring-slate-900/5 transition-transform duration-300 group-hover:scale-110">
				<feature.icon className="text-slate-800 size-5 sm:size-6" strokeWidth={1.75} aria-hidden />
			</div>
			<h3 className="mt-6 text-base font-bold text-slate-900 md:text-lg tracking-tight transition-colors group-hover:text-indigo-600">{feature.title}</h3>
			<p className="text-slate-600 relative z-20 mt-2 text-xs sm:text-sm font-normal leading-relaxed">{feature.description}</p>
		</div>
	);
}

function GridPattern({
	width,
	height,
	x,
	y,
	squares,
	...props
}: React.ComponentProps<'svg'> & { width: number; height: number; x: string; y: string; squares?: number[][] }) {
	const patternId = React.useId();

	return (
		<svg aria-hidden="true" {...props}>
			<defs>
				<pattern id={patternId} width={width} height={height} patternUnits="userSpaceOnUse" x={x} y={y}>
					<path d={`M.5 ${height}V.5H${width}`} fill="none" />
				</pattern>
			</defs>
			<rect width="100%" height="100%" strokeWidth={0} fill={`url(#${patternId})`} />
			{squares && (
				<svg x={x} y={y} className="overflow-visible">
					{squares.map(([x, y], index) => (
						<rect strokeWidth="0" key={index} width={width + 1} height={height + 1} x={x * width} y={y * height} />
					))}
				</svg>
			)}
		</svg>
	);
}

function genRandomPattern(length?: number): number[][] {
	length = length ?? 5;
	return Array.from({ length }, () => [
		Math.floor(Math.random() * 4) + 7, // random x between 7 and 10
		Math.floor(Math.random() * 6) + 1, // random y between 1 and 6
	]);
}

export default FeatureCard;
