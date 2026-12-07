import React from "react";

// 1584 x 396 is LinkedIn's banner size. Children place themselves
// absolutely, on the right, clear of the profile photo at bottom left.
export default function BannerWrapper({ children, bannerRef }) {
	return (
		<div
			ref={bannerRef}
			className="relative overflow-hidden w-[1584px] h-[396px] bg-paper text-ink font-sans"
		>
			{children}
		</div>
	);
}
