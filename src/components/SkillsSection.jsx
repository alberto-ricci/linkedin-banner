import React from "react";
import {
	IconHierarchy2,
	IconCode,
	IconRobot,
	IconDeviceGamepad2,
	IconHeartHandshake,
} from "@tabler/icons-react";

const ICON_PROPS = { size: 46, stroke: 1.5 };

const ROLES = [
	{ Icon: IconHierarchy2, label: "Agile PM" },
	{ Icon: IconCode, label: "Full stack" },
	{ Icon: IconRobot, label: "AI" },
	{ Icon: IconDeviceGamepad2, label: "Game dev", note: "mblede.itch.io" },
	{ Icon: IconHeartHandshake, label: "Volunteering" },
];

export default function SkillsSection() {
	return (
		<div className="absolute right-[63px] bottom-[95px] flex gap-[37px] items-start">
			{ROLES.map(({ Icon, label, note }) => (
				<div key={label} className="flex flex-col items-center gap-[4px] text-accent">
					{React.createElement(Icon, ICON_PROPS)}
					<span className="text-[26px] leading-tight text-ink-2 whitespace-nowrap">
						{label}
					</span>
					{note && (
						<span className="text-[24px] leading-tight whitespace-nowrap">
							{note}
						</span>
					)}
				</div>
			))}
		</div>
	);
}
