import _ from "lodash";
import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { ClickAwayListener, LinearProgress } from "@mui/material";
import { theme } from "uikit";
import { SVGgeneral } from "../../utils/generalSprite";
import i18n from "../../utils/i18n";

const StyleSearchInput = styled.div`
	position: relative;
	display: flex;
	align-items: center;
	.search_btn {
		position: absolute;
		left: 10px;
		.svg {
			width: 16px;
			height: 16px;
			fill: var(--base-color-violet);
		}
	}
	.textInput {
		width: 100%;
		height: 40px;
		padding-left: 40px;
		padding-right: 10px;
		border-radius: 3px;
		//box-shadow: 0px 2px 2px 0px #00000014 inset;
		font-family: ${theme.font.n};
		font-size: 16px;
		color: var(--base-color-violet);
		//background-color: var(--base-color-light-violet);
		box-shadow: 0 0 0 1px #ebebeb;
		&::placeholder {
			color: var(--base-color-violet);
		}
		&:focus {
			outline: none;
			//box-shadow: 0px 2px 2px 0px #00000014 inset,
			//  0 0 0 1px var(--base-color-violet);
			box-shadow: 0 0 0 1px var(--base-color-violet);
		}
	}
	.MuiLinearProgress-root {
		width: 100%;
		position: absolute;
		bottom: 0px;
		/* top-left | top-right | bottom-right | bottom-left */
		border-radius: 0 0 3px 3px;
		.MuiLinearProgress-colorPrimary {
			background-color: var(--base-color-light-violet);
		}
		.MuiLinearProgress-barColorPrimary {
			background-color: var(--base-color-violet);
		}
	}
`;

const StyledButton = styled.div`
	position: absolute;
	height: 100%;
	right: 0;
	top: 50%;
	transform: translateY(-50%);
	display: flex;
	align-items: center;
	cursor: pointer;
	padding-right: 8px;
	.x_svg {
		width: 11px;
		height: 11px;
		fill: var(--base-color-violet);
	}
	&:hover {
		.x_svg {
			fill: #858484;
		}
	}
`;

export default function SearchInput({
	onChange,
	onPressEnter,
	onPressButton = false,
	onFocus = false,
	onClick,
	focus = false,
	onBlur,
	value = "",
	control = false,
	style,
	className = "",
	placeholder = `${
		i18n.t("table_config.header.filter_mode.search", "Поиск") || "Поиск"
	}...`,
	deleteButton = true,
	disabled = false,
	isLoading = false,
	styleToChild = {},
}) {
	const inputEl = useRef(null);
	const [state, setState] = useState("");

	useEffect(() => {
		if (control) {
			if (value !== state) setState(value);
		}
	}, [value]);

	if (focus) inputEl.current.focus();

	const clickAwaitHandle = (bool) => onFocus && onFocus(bool);
	const deleteHandler = () => {
		setState("");
		inputEl.current.focus();
		if (!_.isUndefined(onChange)) onChange("");
	};

	return (
		<StyleSearchInput style={style} className={className}>
			{onPressButton ? (
				<button
					type="button"
					className="search_btn"
					onClick={() => {
						if (!_.isUndefined(onPressButton)) onPressButton(state);
					}}
				>
					<SVGgeneral id="search-ico-light" className="svg" />
				</button>
			) : (
				<div className="search_btn">
					<SVGgeneral id="search-ico-light" className="svg" />
				</div>
			)}

			<ClickAwayListener
				mouseEvent="onMouseDown"
				onClickAway={() => clickAwaitHandle(false)}
			>
				<>
					<input
						onBlur={onBlur}
						ref={inputEl}
						onClick={onClick}
						value={
							!_.isUndefined(onChange) && !control ? value : state
						}
						type="text"
						placeholder={placeholder}
						tabIndex="-1"
						className="textInput"
						id="searchInput"
						// eslint-disable-next-line jsx-a11y/no-autofocus
						autoFocus={focus}
						onChange={(e) => {
							if (!_.isUndefined(onChange) && !control)
								onChange(e.currentTarget.value);
							if (_.isUndefined(onChange) && !control)
								setState(e.currentTarget.value);
							if (control) {
								onChange(e.currentTarget.value);
								setState(e.currentTarget.value);
							}
						}}
						onKeyPress={(e) => {
							if (e.charCode === 13) {
								// setState("");
								if (!_.isUndefined(onPressEnter))
									onPressEnter(e.target.value);
							}
						}}
						onFocus={() => clickAwaitHandle(true)}
						autoComplete="off"
						disabled={disabled}
						style={styleToChild}
					/>
					{deleteButton && !_.isEmpty(state) && (
						<StyledButton onClick={deleteHandler}>
							<SVGgeneral id="x" className="x_svg" />
						</StyledButton>
					)}
				</>
			</ClickAwayListener>
			{isLoading && <LinearProgress />}
		</StyleSearchInput>
	);
}
