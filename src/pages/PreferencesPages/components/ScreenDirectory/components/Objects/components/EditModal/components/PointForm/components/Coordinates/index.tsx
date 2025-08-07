/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */
import { LatLngLiteral } from "leaflet";
import { debounce, isEqual } from "lodash";
import React, { useEffect, useMemo, useState } from "react";
import { Row, TextBox, react, useInternal } from "uikit";

const Coordinates = react.inputify<Coordinates.Props, LatLngLiteral>(
	({
		value,

		error,

		onChange,
	}) => {
		const [focused, setFocused] = useState(0);

		const [internalValue, setInternalValue] = useInternal(value);

		const debouncedOnChange = useMemo(
			() => debounce(onChange, 20),
			[onChange],
		);

		useEffect(() => {
			if (focused !== 0) {
				debouncedOnChange.cancel();

				return;
			}

			if (!internalValue || isEqual(internalValue, value)) return;

			debouncedOnChange(internalValue);
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, [focused, internalValue]);

		return (
			<Row sizes="1fr*" gaps="8px">
				<TextBox.TextBox
					type="number"
					placeholder="Северная широта"
					error={!!error}
					value={internalValue?.lat as unknown as string}
					onChange={(lat) =>
						setInternalValue({
							lat: ((Number(lat) + 180) % 360) - 180,
							lng: internalValue?.lng ?? 0,
						})
					}
					onFocus={() => setFocused((value) => ++value)}
					onBlur={() => setFocused((value) => --value)}
				/>
				<TextBox.TextBox
					type="number"
					placeholder="Западная долгота"
					error={!!error}
					value={internalValue?.lng as unknown as string}
					onChange={(lng) =>
						setInternalValue({
							lat: internalValue?.lat ?? 0,
							lng: ((Number(lng) + 180) % 360) - 180,
						})
					}
					onFocus={() => setFocused((value) => ++value)}
					onBlur={() => setFocused((value) => --value)}
				/>
			</Row>
		);
	},
);

declare namespace Coordinates {
	interface Props {}
}

export default Coordinates;
