import React from "react";

export default function HeaderSection({ jobTitle, tagline }) {
	return (
		<div className="space-y-2">
			<h1 className="font-serif text-5xl font-medium tracking-tight text-[#2C2C2A]">
				Alberto Ricci
			</h1>

			<p className="text-[1.35rem] text-[#5F5E5A] leading-snug">
				{jobTitle}
			</p>

			<p className="text-[1.35rem] text-[#993C1D]">{tagline}</p>
		</div>
	);
}
