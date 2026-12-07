import React from "react";

export default function BannerWrapper({ children, bannerRef }) {
	return (
		<div
			ref={bannerRef}
			className="relative flex flex-col justify-between text-[#2C2C2A]
        bg-[#F1EFE8] overflow-hidden
        w-[1584px] h-[396px] px-16 py-10"
		>
			<div className="relative z-10 flex flex-col items-end text-right h-full justify-between pr-12">
				{children}
			</div>
		</div>
	);
}
