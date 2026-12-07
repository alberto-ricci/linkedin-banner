import React from "react";
import {
	FaRobot,
	FaGamepad,
	FaProjectDiagram,
	FaHandsHelping,
	FaCode,
} from "react-icons/fa";

export default function SkillsSection() {
	const roles = [
		{ icon: <FaProjectDiagram />, label: "Agile Project Management" },
		{ icon: <FaCode />, label: "Full Stack Programming" },
		{ icon: <FaRobot />, label: "AI & Automation" },
		{ icon: <FaGamepad />, label: "Game Dev", note: "mblede.itch.io" },
		{ icon: <FaHandsHelping />, label: "Volunteering" },
	];

	return (
		<div className="flex gap-16 justify-end items-start mt-6">
			{roles.map((role) => (
				<div key={role.label} className="flex flex-col items-center">
					<div className="text-6xl mb-2 text-[#993C1D]">{role.icon}</div>
					<p className="text-xl text-[#444441] whitespace-nowrap">
						{role.label}
					</p>
					{role.note && (
						<p className="text-base text-[#993C1D] whitespace-nowrap">
							{role.note}
						</p>
					)}
				</div>
			))}
		</div>
	);
}
