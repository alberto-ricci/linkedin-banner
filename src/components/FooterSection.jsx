import React from "react";
import ReactCountryFlag from "react-country-flag";

export default function FooterSection() {
	const languages = ["IT", "GB", "RO"];

	return (
		<div className="absolute right-[63px] bottom-[28px] flex items-center gap-[16px] text-[24px] italic text-ink-3">
			<span>Always happy to connect, I speak</span>
			<div className="flex gap-[10px]">
				{languages.map((code) => (
					<ReactCountryFlag
						key={code}
						countryCode={code}
						svg
						style={{
							width: "37px",
							height: "26px",
							objectFit: "cover",
							border: "1px solid #B4B2A9",
						}}
					/>
				))}
			</div>
		</div>
	);
}
