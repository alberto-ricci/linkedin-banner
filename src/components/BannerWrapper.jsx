import React from "react";

// 1584 x 396 is LinkedIn's banner size. Children place themselves
// absolutely, on the right, clear of the profile photo at bottom left.
export default function BannerWrapper({ children, bannerRef }) {
	return (
		<div
			ref={bannerRef}
			className="relative overflow-hidden w-[1584px] h-[396px] bg-paper text-ink font-sans"
		>
			{/* Faint dot grid, fading out toward the right */}
			<svg className="absolute inset-0 h-full w-full" aria-hidden="true">
				<defs>
					<pattern id="banner-dots" width="32" height="32" patternUnits="userSpaceOnUse">
						<circle cx="4" cy="4" r="2.5" fill="#D3D1C7" />
					</pattern>
					<linearGradient id="banner-dots-fade" x1="0" x2="1">
						<stop offset="0" stopColor="#fff" stopOpacity="1" />
						<stop offset="0.6" stopColor="#fff" stopOpacity="0" />
					</linearGradient>
					<mask id="banner-dots-mask">
						<rect width="100%" height="100%" fill="url(#banner-dots-fade)" />
					</mask>
				</defs>
				<rect width="100%" height="100%" fill="url(#banner-dots)" mask="url(#banner-dots-mask)" />
			</svg>
			{children}
		</div>
	);
}
