/* eslint-disable react/require-default-props */

import React, { FC, useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Column, theme, useInternal } from "uikit";
import moment from "moment";
import styled from "styled-components";
import TimeSelectModal from "./TimeSelectModal";
import { BaseInputModal } from "../InputModals/BaseInputModal";
import { ScheduledTime } from "./scheduledTime";

interface StyledTimeSelectProps {
	width?: string;
	disabled?: boolean;
}

const StyledTimeSelect = styled(Column)<StyledTimeSelectProps>`
	justify-content: center;
	align-items: space-between;
	width: ${({ width }) => width};
	height: 32px;

	background-color: ${({ disabled }) =>
		disabled ? theme.colors.disabled_filled : `white`};

	padding-inline: 10px;
	border: 1px solid ${theme.colors.color_border_basic};
	border-radius: 5px;
`;

interface Props {
	width?: string;
	value?: Date | null;
	onChange?: (value: Date | null) => void;
	displayModal?: boolean;
	onChangeDisplayModal?: (displayModal?: boolean) => void;
	disabled?: boolean;
}

const TimeSelect: FC<Props> = ({
	value,
	onChange,
	width = "auto",
	displayModal,
	onChangeDisplayModal,
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	disabled = false,
}) => {
	const { t } = useTranslation();
	const [display, setDisplay] = useInternal(displayModal);

	const open = useCallback(() => {
		if (!disabled) {
			setDisplay(true);
			onChangeDisplayModal?.(true);
		}
	}, [disabled, setDisplay, onChangeDisplayModal]);

	const close = useCallback(() => {
		setDisplay(false);
		onChangeDisplayModal?.(false);
	}, [setDisplay, onChangeDisplayModal]);

	useEffect(() => {
		if (disabled) setDisplay(false);
	}, [disabled, setDisplay]);

	useEffect(() => {
		if (display) {
			const nodeList = document.querySelectorAll("*");
			nodeList.forEach((element) => {
				const myElement = element as HTMLElement;
				myElement.tabIndex = -1;
			});
		} else {
			const nodeList = document.querySelectorAll("*");
			nodeList.forEach((element) => {
				const myElement = element as HTMLElement;
				myElement.tabIndex = 0;
			});
		}
	}, [display]);

	return (
		<StyledTimeSelect width={width} disabled={disabled} onClick={open}>
			{display && (
				<BaseInputModal<ScheduledTime>
					title={t(`order_page.order_form.order_time.title`) ?? ""}
					value={{
						on: "later",
						time: value ?? new Date(),
					}}
					onSubmit={(scheduledTime) => {
						const newValue =
							scheduledTime.on === "now"
								? null
								: scheduledTime.time;

						onChange?.(newValue);
						close();
					}}
					onClose={close}
					content={TimeSelectModal}
				/>
			)}

			<pre
				style={{
					overflow: "hidden",
					cursor: "pointer",
				}}
			>
				{value
					? moment(value).format(`HH:mm DD/MM/yyyy`)
					: t([`order_page.order_form.order_time.now`, "На сейчас"])}
			</pre>
		</StyledTimeSelect>
	);
};

export default TimeSelect;
