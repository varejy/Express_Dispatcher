/* eslint-disable import/no-unresolved */
/* eslint-disable no-shadow */
/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
/* eslint-disable @typescript-eslint/no-non-null-assertion */

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
	Column,
	Icon,
	react,
	Row,
	TextSelect,
	theme,
	useContextedFunction,
	useDebounce,
	useInternal,
} from "uikit";
import { InputifiedComponentProps } from "uikit/dist/utils/react";
import { LatLngLiteral } from "leaflet";
import Coordinates from "./components/Coordinates";
import searchAddress from "./functions/searchAddress";
import searchSettlement from "./functions/searchSettlement";
import searchStreet from "./functions/searchStreet";
import InternalController from "./Controller";
import Map from "../../../../../../../../../../redux/services/Map";
import Address from "../../../../../../../../../../types/Address";
import { useTypedSelector } from "../../../../../../../../../../redux/store";
import settlementToString from "./functions/settlementToString";
import streetToString from "./functions/streetToString";

const PointForm = react.withController<
	PointForm.InputifiedPropsBase,
	InternalController
>(
	react.inputify<PointForm.PropsBaseWithController, PointForm.Value>(
		({
			value,

			language,
			autoResolve,

			controller,

			onChange,
		}) => {
			const {
				inputRequestDelayMs: delaySearchRequest,
				searchRadiusMeters: searchRadius,
				minSearchQueryLength,
			} = useTypedSelector((state) => state.settings.map);

			const rootRef = useRef<HTMLDivElement | null>(null);

			const defaultValue = useMemo<PointForm.Value>(() => ({}), []);

			const [internalValue] = useInternal(value ?? defaultValue);

			const internalAddress = useMemo(
				() => internalValue.address ?? {},
				[internalValue.address],
			);

			/* #region Settlement logic */
			const [settlementQuery, setSettlementQuery] = useInternal(
				settlementToString(internalAddress),
			);

			const [settlementFieldError, setSettlementFieldError] =
				useState(false);

			const [settlement, setSettlement] =
				useState<PointForm.Settlement | null>(null);

			const [settlementOptions, setSettlementOptions] = useState<
				TextSelect.Props<PointForm.Settlement>["options"]
			>([]);

			const searchSettlementContext = useMemo<searchSettlement.Context>(
				() => ({
					query: settlementQuery,
					language,
					minSearchQueryLength,
					onSearch: (settlements) => {
						const settlementOptions = settlements?.map(
							(object, index) => ({
								key: index,
								label: settlementToString(object),
								value: {
									countryCode: object.countryCode,
									country: object.country,
									settlementType: object.settlementType,
									settlement: object.settlement,
									district: object.district,
									region: object.region,
									coordinates: object.coordinates,
								},
							}),
						);

						setSettlementOptions(settlementOptions);

						if (settlementOptions.length)
							setSettlement(settlementOptions[0].value);
					},
				}),
				[language, minSearchQueryLength, settlementQuery],
			);

			const [contextedSearchSettlement, setSearchSettlementContext] =
				useContextedFunction(searchSettlement, searchSettlementContext);

			setSearchSettlementContext(searchSettlementContext);

			const debouncedSearchSettlement = useDebounce(
				contextedSearchSettlement,
				delaySearchRequest,
			);

			useEffect(() => {
				if (autoResolve) debouncedSearchSettlement();
				// eslint-disable-next-line react-hooks/exhaustive-deps
			}, [searchSettlementContext, autoResolve]);
			/* #endregion */

			/* #region Street logic */
			const [streetQuery, setStreetQuery] = useInternal(
				streetToString(internalAddress),
			);

			const [street, setStreet] = useState<PointForm.Street | null>(null);

			const [streetFieldError, setStreetFieldError] = useState(false);

			const [streetOptions, setStreetOptions] = useState<
				TextSelect.Props<PointForm.Street>["options"]
			>([]);

			const searchStreetContext = useMemo<searchStreet.Context>(
				() =>
					settlement
						? {
								query: streetQuery,
								searchRadius,
								coordinates: settlement.coordinates,
								language,
								minSearchQueryLength,
								onSearch: (streets) => {
									const streetOptions = streets?.map(
										(object, index) => ({
											key: index,
											label: streetToString(object),
											value: {
												streetType: object.streetType,
												street: object.street,
												houses: object.streetHouses.map(
													(streetHouse) =>
														streetHouse.number,
												),
												coordinates: object.coordinates,
											},
										}),
									);

									setStreetOptions(streetOptions);

									if (streetOptions.length)
										setStreet(streetOptions[0].value);
								},
						  }
						: {},
				[
					language,
					minSearchQueryLength,
					searchRadius,
					settlement,
					streetQuery,
				],
			);

			const [contextedSearchStreet, setSearchStreetContext] =
				useContextedFunction(searchStreet, searchStreetContext);

			setSearchStreetContext(searchStreetContext);

			const debouncedStreetSettlement = useDebounce(
				contextedSearchStreet,
				delaySearchRequest,
			);

			useEffect(() => {
				if (autoResolve) debouncedStreetSettlement();
				// eslint-disable-next-line react-hooks/exhaustive-deps
			}, [searchStreetContext, autoResolve]);
			/* #endregion */

			/* #region House logic */
			const [houseQuery, setHouseQuery] = useInternal(
				internalAddress.house ?? "",
			);

			const [houseFieldError, setHouseFieldError] = useState(false);

			const [house, setHouse] = useState<PointForm.House | null>(null);

			const houseOptions = useMemo(
				() =>
					street?.houses
						.filter((house) => house.indexOf(houseQuery) !== -1)
						.map((house, index) => ({
							key: index,
							label: house,
							value: house,
						})) ?? [],
				[houseQuery, street?.houses],
			);

			const searchAddressContext = useMemo<searchAddress.Context>(
				() =>
					house && street && settlement
						? {
								query: `${house}, ${streetToString(
									street,
								)}, ${settlementToString(settlement)}`,
								searchRadius,
								coordinates: street!.coordinates,
								language,
								minSearchQueryLength,
								onSearch: (addresses) => {
									const { coordinates } = addresses.find(
										(address) => address.number === house,
									);

									onChange({ ...internalValue, coordinates });
								},
						  }
						: {},
				[
					house,
					internalValue,
					language,
					minSearchQueryLength,
					onChange,
					searchRadius,
					settlement,
					street,
				],
			);

			const [contextedSearchAddress, setSearchAddressContext] =
				useContextedFunction(searchAddress, searchAddressContext);

			setSearchAddressContext(searchAddressContext);

			const debouncedSearchAddress = useDebounce(
				contextedSearchAddress,
				delaySearchRequest,
			);

			useEffect(() => {
				if (autoResolve) debouncedSearchAddress();
				// eslint-disable-next-line react-hooks/exhaustive-deps
			}, [searchAddressContext, autoResolve]);
			/* #endregion */

			const [coordinatesFiledError, setCoordinatesFieldError] =
				useState(false);

			controller.setContext({
				rootRef,

				settlementQuery,
				streetQuery,
				houseQuery,
				coordinates: internalValue.coordinates,

				setSettlementFieldError,
				setStreetFieldError,
				setHouseFieldError,
				setCoordinatesFieldError,
			});

			useEffect(() => {
				if (settlementQuery) setSettlementFieldError(false);
			}, [settlementQuery]);

			useEffect(() => {
				if (streetQuery) setStreetFieldError(false);
			}, [streetQuery]);

			useEffect(() => {
				if (houseQuery) setHouseFieldError(false);
			}, [houseQuery]);

			useEffect(() => {
				if (internalValue.coordinates) setCoordinatesFieldError(false);
			}, [internalValue.coordinates]);

			return (
				<Column ref={rootRef} gaps="8px* 10px">
					<Row align="center" sizes="20px! 1fr" gaps="16px 8px*">
						<Icon
							id="city"
							size={[20, 20]}
							colors={[theme.colors.primary]}
						/>
						<TextSelect
							placeholder="Город"
							error={settlementFieldError}
							value={settlementQuery}
							options={autoResolve ? settlementOptions : []}
							onChange={(value) => {
								setSettlementFieldError(false);
								setSettlementQuery(value);
							}}
							onSelect={(option) => setSettlement(option.value)}
						/>
					</Row>
					<Row
						align="center"
						sizes="20px! 1fr 180px!"
						gaps="16px 8px*"
					>
						<Icon
							id="marker-on-map"
							size={[20, 20]}
							colors={[theme.colors.primary]}
						/>
						<TextSelect
							placeholder="Адрес"
							error={streetFieldError}
							value={streetQuery}
							options={autoResolve ? streetOptions : []}
							onChange={(value) => {
								setStreetFieldError(false);
								setStreetQuery(value);
							}}
							onSelect={(option) => setStreet(option.value)}
						/>
						<TextSelect
							placeholder="Номер дома"
							error={houseFieldError}
							value={houseQuery}
							options={autoResolve ? houseOptions : []}
							onChange={(value) => {
								setHouseFieldError(false);
								setHouseQuery(value);
							}}
							onSelect={(option) => setHouse(option.value)}
						/>
					</Row>
					<Row align="center" sizes="20px! 1fr" gaps="16px">
						<Icon
							id="compass"
							size={[20, 20]}
							colors={[theme.colors.primary]}
						/>
						<Coordinates
							error={coordinatesFiledError}
							value={internalValue.coordinates}
							onChange={(coordinates) => {
								setCoordinatesFieldError(false);
								onChange({ ...internalValue, coordinates });
							}}
						/>
					</Row>
				</Column>
			);
		},
	),
	InternalController,
);

declare namespace PointForm {
	interface Settlement {
		countryCode: string;
		country: string;
		settlementType: string;
		settlement: string;
		district: string;
		region: string;
		coordinates: LatLngLiteral;
	}

	interface Street {
		streetType: string;
		street: string;
		houses: House[];
		coordinates: LatLngLiteral;
	}

	type House = string;

	interface Value {
		coordinates?: LatLngLiteral;
		address?: Partial<Address>;
	}

	interface PropsBase {
		language: Map.Language;

		autoResolve: boolean;
	}

	interface PropsBaseWithController extends PropsBase {
		controller: InternalController;
	}

	type InputifiedPropsBase = PropsBase & InputifiedComponentProps<Value>;

	type Props = PropsBaseWithController & InputifiedPropsBase;

	type Controller = InternalController;
}

export default PointForm;
