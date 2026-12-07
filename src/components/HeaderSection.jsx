import React from "react";

export default function HeaderSection({ jobTitle, tagline }) {
	return (
		<div className="absolute right-[63px] top-[32px] text-right">
			<h1 className="font-serif text-[52px] font-medium leading-[1.1] text-ink">
				Alberto Ricci
			</h1>
			<p className="text-[28px] leading-[1.4] text-ink-3">{jobTitle}</p>
			<p className="text-[28px] leading-[1.4] text-accent">{tagline}</p>
		</div>
	);
}
