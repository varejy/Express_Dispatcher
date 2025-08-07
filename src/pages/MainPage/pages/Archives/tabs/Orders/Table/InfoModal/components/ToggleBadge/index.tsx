import React, { FC } from "react";
import Badge from "../Badge";

const ToggleBadge: FC<ToggleBadge.Props> = ({ value, onChange, ...props }) => (
	<Badge active={value} onClick={() => onChange(!value)} {...props} />
);

declare namespace ToggleBadge {
	interface Props extends Omit<Badge.Props, "active" | "onClick"> {
		value?: boolean;
		onChange: (value: boolean) => void;
	}
}

export default ToggleBadge;
