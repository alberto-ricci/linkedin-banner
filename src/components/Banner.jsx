import React, { useEffect, useRef, useState } from "react";
import HeaderSection from "./HeaderSection";
import SkillsSection from "./SkillsSection";
import FooterSection from "./FooterSection";
import BannerWrapper from "./BannerWrapper";

import * as htmlToImage from "html-to-image";

const JOB_TITLE_KEY = "banner.jobTitle";
const DEFAULT_JOB_TITLE = "Care Project Manager @ Nokia";

export default function Banner() {
	const bannerRef = useRef(null);
	const [jobTitle, setJobTitle] = useState(
		() => localStorage.getItem(JOB_TITLE_KEY) ?? DEFAULT_JOB_TITLE,
	);

	useEffect(() => {
		localStorage.setItem(JOB_TITLE_KEY, jobTitle);
	}, [jobTitle]);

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
			{/* Banner */}
			<BannerWrapper bannerRef={bannerRef}>
				<HeaderSection jobTitle={jobTitle} />
				<SkillsSection />
				<FooterSection />
			</BannerWrapper>

			{/* Job description editor (not part of the exported image) */}
			<label className="flex items-center gap-3 text-gray-700">
				<span className="font-medium">Job description</span>
				<input
					type="text"
					value={jobTitle}
					onChange={(e) => setJobTitle(e.target.value)}
					className="w-[28rem] px-3 py-2 rounded-md border border-gray-300 bg-white
          focus:outline-none focus:ring-2 focus:ring-sky-500"
				/>
			</label>

			{/* Download button */}
			<button
				onClick={handleDownload}
				className="px-5 py-2 rounded-md bg-sky-600 hover:bg-sky-700
          text-white font-medium shadow-md transition"
			>
				Download as JPG
			</button>
		</div>
	);
}
