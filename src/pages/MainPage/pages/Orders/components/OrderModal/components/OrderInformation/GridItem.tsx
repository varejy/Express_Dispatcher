/* eslint-disable import/no-unresolved */

import React, { PropsWithChildren, ReactElement } from "react";
import { styled } from "@storybook/theming";

import { Controller } from "react-hook-form";
import {
	Control,
	ControllerFieldState,
	ControllerRenderProps,
	FieldPath,
	UseFormStateReturn,
} from "react-hook-form/dist/types";
import { useTranslation } from "react-i18next";
import { StyledLabel } from "../TextMods";
import { Schema } from "../../../../../../../../redux/constants/OrdersPage/order";

interface StyledProps extends PropsWithChildren {
	area: string;
}

const StyledGridItem = styled.div<StyledProps>`
	grid-area: ${(props) => props.area};
	display: grid;
	grid-template-columns: auto 1fr;
	align-items: center;

	> * {
		&:nth-child(1) {
			margin-inline: 8px;
		}
	}
`;

export interface GridItemProps<P extends FieldPath<Schema>> {
	area: string;
	tkey: string | string[];
	control: Control<Schema, any>;
	name: P;
	render: ({
		field,
		fieldState,
		formState,
	}: {
		field: ControllerRenderProps<Schema, P>;
		fieldState: ControllerFieldState;
		formState: UseFormStateReturn<Schema>;
	}) => ReactElement;
}

function GridItem<P extends FieldPath<Schema>>({
	area,
	tkey,
	control,
	name,
	render,
}: GridItemProps<P>) {
	const { t } = useTranslation();

	return (
		<StyledGridItem area={area}>
			<StyledLabel>{t(tkey)}</StyledLabel>
			<Controller name={name} control={control} render={render} />
		</StyledGridItem>
	);
}

export default GridItem;
