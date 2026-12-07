import React from "react";

export default function HeaderSection({ jobTitle, tagline }) {
	return (
		<div className="absolute right-[63px] top-[24px] flex flex-col items-end">
			<span className="mb-[18px] h-[6px] w-[60px] bg-accent" aria-hidden="true" />
			<h1 className="font-serif text-[56px] font-medium leading-[1.1] tracking-[-0.015em] text-ink">
				Alberto Ricci
			</h1>
			<p className="text-[28px] leading-[1.4] text-ink-3">{jobTitle}</p>
			<p className="text-[26px] leading-[1.4] font-medium tracking-[-0.005em] text-accent">{tagline}</p>
		</div>
	);
}
