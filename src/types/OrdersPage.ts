import { CSSProperties } from "react";

export interface IFieldProps {
	title: string;
	value: string;
	valuePosition?: "bottom" | "right";
	style?: CSSProperties;
}

export interface IStyledProps {
	valuePosition?: "bottom" | "right";
}
