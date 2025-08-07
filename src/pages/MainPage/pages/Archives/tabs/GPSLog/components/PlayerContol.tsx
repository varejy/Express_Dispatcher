import React, { FC, CSSProperties, useEffect } from "react";
import styled from "styled-components";
import { Button, Icon, Row, useInternal } from "uikit";

const StyledRangeInput = styled.input`
	flex-grow: 1;
`;

interface Props {
	isPlaying?: boolean;
	onChangeIsPlaying?: (value: boolean) => void;

	position?: number;
	onChangePosition?: (value: number) => void;

	multiplier?: number;
	onChangeMultiplier?: (value: number) => void;

	durationMS: number;
	refreshRate?: number;
	style?: CSSProperties;
}

const PlayerControl: FC<Props> = ({
	isPlaying: isPlayingExternal = false,
	onChangeIsPlaying,

	position = 0,
	onChangePosition,

	multiplier: multiplierExternal = 1,
	onChangeMultiplier,

	durationMS,
	refreshRate = 60,
	style,
}) => {
	const [isPlaying, setIsPlaying] = useInternal(isPlayingExternal);
	const [pos, setPos] = useInternal(position);
	const [multiplier, setMultiplier] = useInternal(multiplierExternal);

	useEffect(() => {
		const frameTime = 1000 / refreshRate;
		let interval;

		if (isPlaying) {
			if (pos >= durationMS) setPos(0);

			interval = setInterval(() => {
				setPos((prev) => {
					let newValue = prev + frameTime * multiplier;

					if (newValue >= durationMS) {
						newValue = durationMS;
						setIsPlaying(false);
					}

					return newValue;
				});
			}, frameTime);
		}

		return () => {
			clearInterval(interval);
		};
	}, [
		durationMS,
		isPlaying,
		multiplier,
		pos,
		refreshRate,
		setIsPlaying,
		setPos,
	]);

	useEffect(() => {
		onChangeIsPlaying?.(isPlaying);
	}, [isPlaying, onChangeIsPlaying]);

	useEffect(() => {
		onChangePosition?.(pos);
	}, [onChangePosition, pos]);

	useEffect(() => {
		onChangeMultiplier?.(multiplier);
	}, [onChangeMultiplier, multiplier]);

	return (
		<Row
			style={{
				width: "100%",
				paddingInline: "10px",
				paddingBlock: "10px",
				...style,
			}}
			gaps="10px*"
			justify="stretch"
			align="center"
		>
			<Button.Button
				variant="secondary"
				icon={<Icon id={isPlaying ? "pause" : "play"} size={20} />}
				onClick={() => setIsPlaying((prev) => !prev)}
			/>

			<StyledRangeInput
				type="range"
				step={1}
				min={0}
				max={durationMS}
				value={pos}
				onChange={(e) => {
					setPos((prev) => Number(e.target.value) || prev);
				}}
			/>

			<Button.Button
				variant="secondary"
				text={`x${multiplier}`}
				onClick={() =>
					setMultiplier((prev) => (Math.floor(prev) % 4) + 1)
				}
			/>
		</Row>
	);
};

export default PlayerControl;
