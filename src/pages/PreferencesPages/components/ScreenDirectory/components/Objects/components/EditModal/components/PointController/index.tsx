/* eslint-disable import/no-unresolved */
/* eslint-disable @typescript-eslint/no-non-null-assertion */

import { LatLngLiteral, LeafletEventHandlerFnMap } from "leaflet";
import React, { useEffect, useMemo, useRef } from "react";
import MarkerController from "react-leaflet-enhanced-marker";
import { react, useInternal } from "uikit";
import { InputifiedComponentProps } from "uikit/dist/utils/react";
import { defaults } from "lodash";
import Marker from "../../../../../../../../../../components/Marker";
import Map from "../../../../../../../../../../redux/services/Map";
import Address from "../../../../../../../../../../types/Address";
import addressToString from "../PointForm/functions/addressToString";
import NamedMarker from "../../../../../../../../../../components/NamedMarker";

const PointController = react.inputify<
	PointController.PropsBase,
	PointController.Value
>(
	({
		value,

		autoResolve,
		language,
		name,

		onChange,

		onClick,
	}) => {
		const currentRevealPromiseRef = useRef<Promise<any> | null>();
		const isFirstRunRef = useRef(true);

		const defaultValue = useMemo<PointController.Value>(() => ({}), []);

		const [internalValue] = useInternal(value ?? defaultValue);

		const eventHandlers = useMemo<LeafletEventHandlerFnMap>(
			() => ({
				dragend(event) {
					const coordinates = event.target._latlng;

					onChange({
						...internalValue,
						coordinates: {
							lat: coordinates.lat,
							lng: coordinates.lng,
						},
					});
				},

				click: onClick,
			}),
			[internalValue, onChange, onClick],
		);

		useEffect(() => {
			if (
				!autoResolve ||
				isFirstRunRef.current ||
				!internalValue.coordinates
			)
				return;

			(async () => {
				const revealPromise = Map.Point.reveal(
					internalValue.coordinates!,
					{
						language,
					},
				);

				currentRevealPromiseRef.current = revealPromise;

				const { objects } = await revealPromise;

				const address = objects.filter(
					(object) => object.type === "address",
				)[0]?.properties;

				if (currentRevealPromiseRef.current !== revealPromise) return;

				const settlement = objects.filter(
					(object) => object.type === "settlement",
				)[0]?.properties;

				const district = objects.filter(
					(object) => object.type === "district",
				)[0]?.properties;

				const addressData =
					address?.language.en ??
					address?.language.ru ??
					address?.language.uk;

				const districtData =
					district?.language.en ??
					district?.language.ru ??
					district?.language.uk;

				const settlementData =
					settlement?.language.en ??
					settlement?.language.ru ??
					settlement?.language.uk;

				const data = defaults(
					addressData,
					districtData,
					settlementData,
				);

				const processedAddress: Partial<Address> = {
					country: data.country ?? "",
					countryCode: data.countryCode ?? "",
					street: data.street ?? "",
					streetType: data.streetType ?? "",
					settlement: data.settlement ?? "",
					settlementType: data.settlementType ?? "",
					district: data.district ?? "",
					region: data.region ?? "",
					house: data.number ?? "",
				};

				processedAddress.address = addressToString(processedAddress);

				onChange({
					...value,

					address: processedAddress,
				});
			})();
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, [
			autoResolve,
			internalValue.coordinates?.lat,
			internalValue.coordinates?.lng,
		]);

		useEffect(() => {
			isFirstRunRef.current = false;
		}, []);

		return (
			<>
				{internalValue.coordinates && (
					<MarkerController
						icon={
							typeof name === "string" ? (
								<NamedMarker key={`markerIcon`} name={name} />
							) : (
								<Marker key={`markerIcon`} />
							)
						}
						draggable
						position={internalValue.coordinates}
						eventHandlers={eventHandlers}
					/>
				)}
			</>
		);
	},
);

declare namespace PointController {
	interface Value {
		coordinates?: LatLngLiteral;
		address?: Partial<Address>;
	}

	export interface PropsBase {
		autoResolve: boolean;
		language: Map.Language;
		name?: string;

		onClick?: () => void;
	}

	type Props = PropsBase & InputifiedComponentProps<Value>;
}

export default PointController;
