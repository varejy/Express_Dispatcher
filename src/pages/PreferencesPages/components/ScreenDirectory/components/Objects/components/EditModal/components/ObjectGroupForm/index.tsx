/* eslint-disable import/no-unresolved */

import React, { MutableRefObject, useCallback, useMemo, useRef } from "react";
import { Column, Row, react, useInternal } from "uikit";
import { InputifiedComponentProps } from "uikit/dist/utils/react";
import { clone } from "lodash";
import { LatLngTuple } from "leaflet";
import Map from "../../../../../../../../../../redux/services/Map";
import NameForm from "../NameForm";
import PointForm from "../PointForm";
import Stroke from "../Stroke";
import InternalController from "./Controller";
import TaxiServiceForm from "../TaxiServiceForm";
import PointsTitle from "./components/PointsTitle";
import GroupObjectForm from "../GroupObjectForm";
import useSizedArray from "../../../../../../../../../../hooks/useSizedArray";

const ObjectGroupForm = react.withController<
	ObjectGroupForm.InputifiedPropsBase,
	InternalController
>(
	react.inputify<
		ObjectGroupForm.PropsBaseWithController,
		ObjectGroupForm.Value
	>(
		({
			value,

			language,

			controller,

			onChange,

			onDeletePoint,
		}) => {
			const taxiServiceFormRef =
				useRef<TaxiServiceForm.Controller | null>(null);
			const nameFormRef = useRef<NameForm.Controller | null>(null);
			const pointFormRef = useRef<PointForm.Controller | null>(null);

			const defaultValue = useMemo<ObjectGroupForm.Value>(() => ({}), []);

			const [internalValue] = useInternal(value ?? defaultValue);

			const groupObjectFormRefs = useSizedArray(
				internalValue.localObjects?.length ?? 0,
				() =>
					({
						current: null,
					} as MutableRefObject<GroupObjectForm.Controller | null>),
			);

			const taxiServiceFormOnChange = useCallback(
				(taxiServiceId: TaxiServiceForm.Value) =>
					onChange({ ...internalValue, taxiServiceId }),
				[internalValue, onChange],
			);

			const nameFormOnChange = useCallback(
				(name: NameForm.Value) => {
					onChange({
						...internalValue,

						name,
					});
				},
				[internalValue, onChange],
			);

			controller.setContext({
				taxiServiceFormRef,
				nameFormRef,
				pointFormRef,
				groupObjectFormRefs,
			});

			return (
				<Column gaps="16px*2 20px*">
					<TaxiServiceForm
						ref={taxiServiceFormRef}
						value={internalValue.taxiServiceId}
						language={language}
						onChange={taxiServiceFormOnChange}
					/>
					<Stroke />
					<NameForm
						ref={nameFormRef}
						placeholder="Название объекта"
						value={internalValue?.name}
						onChange={nameFormOnChange}
					/>
					{internalValue.vertices && (
						<>
							<Stroke />
							<Row
								align="center"
								justify="space-between"
								gaps="10px"
							>
								<PointsTitle>Точки</PointsTitle>
							</Row>
							{internalValue.localObjects?.map(
								(localObject, index) => (
									<GroupObjectForm
										ref={groupObjectFormRefs[index]}
										key={index}
										value={localObject}
										language={language}
										title={`Точка ${index + 1}`}
										onChange={(newLocalObject) => {
											const newValue =
												clone(internalValue);

											const newValueLocalObjects = clone(
												// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
												newValue.localObjects!,
											);

											newValueLocalObjects[index] =
												newLocalObject;

											newValue.localObjects =
												newValueLocalObjects;

											onChange(newValue);
										}}
										onDelete={() => {
											const newValue =
												clone(internalValue);

											const newValueLocalObjects = clone(
												// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
												newValue.localObjects!,
											);

											newValueLocalObjects.splice(
												index,
												1,
											);

											newValue.localObjects =
												newValueLocalObjects;

											onChange(newValue);

											onDeletePoint(index);
										}}
									/>
								),
							)}
						</>
					)}
				</Column>
			);
		},
	),
	InternalController,
);

declare namespace ObjectGroupForm {
	interface Value {
		taxiServiceId?: number;

		name?: NameForm.Value;
		localObjects?: GroupObjectForm.Value[];
		vertices?: LatLngTuple[];
	}

	interface PropsBase {
		language: Map.Language;

		onDeletePoint: (index: number) => void;
	}

	interface PropsBaseWithController extends PropsBase {
		controller: InternalController;
	}

	type InputifiedPropsBase = PropsBase & InputifiedComponentProps<Value>;

	type Props = PropsBaseWithController & InputifiedPropsBase;

	type Controller = InternalController;
}

export default ObjectGroupForm;
