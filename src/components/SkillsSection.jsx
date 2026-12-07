import React from "react";
import {
	IconHierarchy2,
	IconCode,
	IconRobot,
	IconDeviceGamepad2,
	IconHeartHandshake,
} from "@tabler/icons-react";

const ICON_PROPS = { size: 64, stroke: 1.5 };

export default function SkillsSection() {
	const roles = [
		{ icon: <IconHierarchy2 {...ICON_PROPS} />, label: "Agile Project Management" },
		{ icon: <IconCode {...ICON_PROPS} />, label: "Full Stack Programming" },
		{ icon: <IconRobot {...ICON_PROPS} />, label: "AI & Automation" },
		{
			icon: <IconDeviceGamepad2 {...ICON_PROPS} />,
			label: "Game Dev",
			note: "mblede.itch.io",
		},
		{ icon: <IconHeartHandshake {...ICON_PROPS} />, label: "Volunteering" },
	];

	return (
		<div className="flex gap-16 justify-end items-start mt-6">
			{roles.map((role) => (
				<div key={role.label} className="flex flex-col items-center">
					<div className="mb-2 text-[#993C1D]">{role.icon}</div>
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
