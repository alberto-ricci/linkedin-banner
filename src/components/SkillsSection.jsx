import React from "react";
import {
	IconHierarchy2,
	IconCode,
	IconRobot,
	IconDeviceGamepad2,
	IconHeartHandshake,
	IconBrandItch,
	IconCertificate,
	IconBrandReact,
	IconBolt,
	IconWorld,
} from "@tabler/icons-react";

const ICON_PROPS = { size: 44, stroke: 1.5 };

const ROLES = [
	{
		Icon: IconHierarchy2,
		label: "Agile PM",
		note: { Icon: IconCertificate, text: "PSM I" },
	},
	{
		Icon: IconCode,
		label: "Full stack",
		note: { Icon: IconBrandReact, text: "React · SQL" },
	},
	{
		Icon: IconRobot,
		label: "AI & automation",
		note: { Icon: IconBolt, text: "Power Automate" },
	},
	{
		Icon: IconDeviceGamepad2,
		label: "Game dev",
		note: { Icon: IconBrandItch, text: "mblede.itch.io" },
	},
	{
		Icon: IconHeartHandshake,
		label: "Volunteering",
		note: { Icon: IconWorld, text: "Erasmus+" },
	},
];

export default function SkillsSection() {
	return (
		<div className="absolute right-[63px] top-[206px] flex gap-[44px] items-start">
			{ROLES.map(({ Icon, label, note }) => (
				<div key={label} className="relative flex flex-col items-center gap-[6px] text-accent">
					{React.createElement(Icon, ICON_PROPS)}
					<span className="text-[24px] leading-tight tracking-[-0.005em] text-ink-2 whitespace-nowrap">
						{label}
					</span>
					{note && (
						<span className="absolute top-full mt-[8px] flex items-center gap-[5px] rounded-full border border-accent/25 px-[10px] py-[2px] text-[17px] font-medium leading-snug whitespace-nowrap">
							{React.createElement(note.Icon, { size: 17, stroke: 1.75 })}
							{note.text}
						</span>
					)}
				</div>
			))}
		</div>
	);
}
