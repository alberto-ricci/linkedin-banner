import React, { useEffect, useRef, useState } from "react";
import HeaderSection from "./HeaderSection";
import SkillsSection from "./SkillsSection";
import FooterSection from "./FooterSection";
import BannerWrapper from "./BannerWrapper";

import * as htmlToImage from "html-to-image";

// Text the user can change on the site; each is remembered in this browser.
function useStoredText(key, fallback) {
	const [value, setValue] = useState(
		() => localStorage.getItem(key) ?? fallback,
	);

	useEffect(() => {
		localStorage.setItem(key, value);
	}, [key, value]);

	return [value, setValue];
}

function TextField({ label, value, onChange }) {
	return (
		<label className="flex items-center gap-3 text-gray-700">
			<span className="w-36 text-right font-medium">{label}</span>
			<input
				type="text"
				value={value}
				onChange={(e) => onChange(e.target.value)}
				className="w-[28rem] px-3 py-2 rounded-md border border-gray-300 bg-white
          focus:outline-none focus:ring-2 focus:ring-[#D85A30]"
			/>
		</label>
	);
}

export default function Banner() {
	const bannerRef = useRef(null);
	const [jobTitle, setJobTitle] = useStoredText(
		"banner.jobTitle",
		"Care Project Manager @ Nokia",
	);
	const [tagline, setTagline] = useStoredText(
		"banner.tagline",
		"Learning Game Development & Tech Enthusiast",
	);

	const handleDownload = async () => {
		if (!bannerRef.current) return;

		try {
			const dataUrl = await htmlToImage.toJpeg(bannerRef.current, {
				quality: 0.95,
				width: 1584,
				height: 396,
			});
			const link = document.createElement("a");
			link.download = "Alberto_Ricci_LinkedIn_Banner_1584x396.jpg";
			link.href = dataUrl;
			link.click();
		} catch (error) {
			console.error("Failed to export banner:", error);
		}
	};

	return (
		<div className="flex flex-col items-center gap-4">
			<BannerWrapper bannerRef={bannerRef}>
				<HeaderSection jobTitle={jobTitle} tagline={tagline} />
				<SkillsSection />
				<FooterSection />
			</BannerWrapper>

			{/* Editors (not part of the exported image) */}
			<TextField label="Job description" value={jobTitle} onChange={setJobTitle} />
			<TextField label="Tagline" value={tagline} onChange={setTagline} />

			<button
				onClick={handleDownload}
				className="px-5 py-2 rounded-md bg-[#D85A30] hover:bg-[#993C1D]
          text-white font-medium shadow-md transition"
			>
				Download as JPG
			</button>
		</div>
	);
}
