/* eslint-disable no-shadow */
/* eslint-disable react/require-default-props */

import React, { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import { theme, useInternal, Row, Flex } from "uikit";
import useKeyBind from "../../hooks/useKeyBind";
import BaseModal, { BaseModalProps } from "./BaseModal";

interface StyledButtonProps {
	color: string;
}

const StyledButton = styled.button<StyledButtonProps>`
	color: white;
	font-size: 14px;
	font-weight: 600;
	background-color: ${(props) => props.color};
	flex: 1 0 0;
	height: 40px;
	padding: 0;
`;

const StyledFlex = styled(Flex)`
	&:hover {
		backdrop-filter: brightness(0.9);
	}
`;

export type InputModalContent<T> = (methods: {
	value: T;
	setValue: (value: React.SetStateAction<T>) => void;
	submit: () => void;
	cancel: () => void;
}) => React.ReactNode;

export interface BaseInputModalProps<T> extends BaseModalProps {
	value: T;
	onChange?: (value: T) => void;
	onSubmit: (value: T) => void;
	content: InputModalContent<T>;
	hideDefaultButtons?: boolean;
}

export function BaseInputModal<T>({
	value,
	onChange,
	onSubmit,
	onClose,
	content,
	hideDefaultButtons,
	...props
}: BaseInputModalProps<T>) {
	const { t } = useTranslation();
	const [internal, setInternal] = useState(value);

	const change = useCallback(
		(value: React.SetStateAction<T>) => {
			setInternal((prev) => {
				const newValue =
					typeof value === "function"
						? (value as <T>(prevState: T) => T)(prev)
						: value;

				onChange?.(newValue);
				return newValue;
			});
		},
		[onChange],
	);
	const submit = useCallback(() => onSubmit(internal), [internal, onSubmit]);
	const cancel = useCallback(() => onClose?.(), [onClose]);

	useKeyBind(["Escape"], (e) => {
		cancel();
		e.preventDefault();
		e.stopPropagation();
	});
	useKeyBind(["ArrowUp"], (e) => {
		e.stopPropagation();
	});
	useKeyBind(["ArrowDown"], (e) => {
		e.stopPropagation();
	});

	return (
		<BaseModal {...props} onClose={onClose}>
			{content({
				value: internal,
				setValue: change,
				submit,
				cancel,
			})}

			<Row>
				{!hideDefaultButtons && (
					<>
						<StyledButton
							color={theme.colors.error}
							onClick={cancel}
							style={{
								borderRadius: "0 0 0 10px",
								overflow: "hidden",
							}}
						>
							<StyledFlex
								justify="center"
								align="center"
								maxedWidth
								maxedHeight
							>
								{t([`cancel`, "Отменить"])}
							</StyledFlex>
						</StyledButton>

						<StyledButton
							color={theme.colors.info}
							onClick={submit}
							style={{
								borderRadius: "0 0 10px 0",
								overflow: "hidden",
							}}
						>
							<StyledFlex
								justify="center"
								align="center"
								maxedWidth
								maxedHeight
							>
								{t([`confirm`, "Подтвердить"])}
							</StyledFlex>
						</StyledButton>
					</>
				)}
			</Row>
		</BaseModal>
	);
}
