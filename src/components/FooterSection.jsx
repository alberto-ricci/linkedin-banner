import React from "react";
import ReactCountryFlag from "react-country-flag";

export default function FooterSection() {
	const languages = ["IT", "GB", "RO"];

	return (
		<div className="absolute right-[63px] bottom-[22px] flex items-center gap-[14px] text-[20px] italic text-ink-3">
			<span>Always happy to connect, I speak</span>
			<div className="flex gap-[8px]">
				{languages.map((code) => (
					<ReactCountryFlag
						key={code}
						countryCode={code}
						svg
						style={{
							width: "28px",
							height: "20px",
							objectFit: "cover",
							borderRadius: "3px",
							boxShadow: "0 0 0 1px rgba(44,44,42,0.15)",
						}}
					/>
				))}
			</div>
		</div>
	);
}
