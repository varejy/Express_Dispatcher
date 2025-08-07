/* eslint-disable import/no-unresolved */

import React, { useCallback, useMemo, useRef, useState } from "react";
import { Column, Option, react, useInternal } from "uikit";
import { InputifiedComponentProps } from "uikit/dist/utils/react";
import InternalController from "./Controller";
import Language from "../../../../../../../../../../../../services/Language";
import TaxiServiceForm from "../../../../../../../../../../../../components/TaxiServiceForm";
import NameForm from "./components/NameForm";
import FieldContainer from "./components/FieldContainer";
import MultiSelectWithModal from "../../../../../../../../../../../../components/MultiSelectWithModal";
import useModelSubscribe from "../../../../../../../../../../../../hooks/useModelSubscribe";
import Sector from "../../../../../../../../../../../../services/Sector";

const Form = react.withController<Form.InputifiedPropsBase, InternalController>(
	react.inputify<Form.PropsBaseWithController, Form.Value>(
		({
			value,

			language,

			controller,

			onChange,
		}) => {
			const taxiServiceFormRef =
				useRef<TaxiServiceForm.Controller | null>(null);
			const nameFormRef = useRef<NameForm.Controller | null>(null);

			const defaultValue = useMemo<Form.Value>(
				() => ({ bySector: false }),
				[],
			);

			const [internalValue] = useInternal(value ?? defaultValue);

			const [sectorMultiSelectError, setSectorMultiSelectError] =
				useState(false);

			const sectorData = useModelSubscribe({}, Sector);

			const sectors = useMemo(
				() => sectorData?.cache ?? [],
				[sectorData?.cache],
			);

			const sectorById = useMemo(
				() =>
					sectors.reduce((accumulator, sector) => {
						accumulator[sector.id] = sector;

						return accumulator;
					}, {} as Record<number, Sector.Model>),
				[sectors],
			);

			const sectorOptions = useMemo<Option<number | "outside">[]>(
				() => [
					{
						key: "outside",
						label: "Вне секторов",
						value: "outside",
					},
					...sectors
						.filter(
							(sector) =>
								internalValue.bySector ||
								(typeof internalValue.taxiServiceId !==
									"undefined" &&
									sector.taxiServiceId ===
										internalValue.taxiServiceId),
						)
						.map((sector) => ({
							key: sector.id,
							label: sector.name[language],
							value: sector.id,
						})),
				],
				[
					internalValue.bySector,
					internalValue.taxiServiceId,
					language,
					sectors,
				],
			);

			controller.setContext({
				value,

				setSectorMultiSelectError,

				taxiServiceFormRef,
				nameFormRef,
			});

			const taxiServiceFormOnChange = useCallback(
				(taxiServiceId: TaxiServiceForm.Value) => {
					const sectorIds = internalValue.bySector
						? internalValue.sectorIds
						: internalValue.sectorIds?.filter(
								(sectorId) =>
									!sectorById[sectorId] ||
									sectorById[sectorId].taxiServiceId ===
										taxiServiceId,
						  );

					onChange({ ...internalValue, sectorIds, taxiServiceId });
				},
				[internalValue, onChange, sectorById],
			);

			const sectorMultiSelectOnChange = useCallback(
				(sectorIds: MultiSelectWithModal.Value) => {
					setSectorMultiSelectError(false);

					onChange({
						...internalValue,
						sectorIds: sectorIds as (number | "outside")[],
					});
				},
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

			return (
				<>
					<Column gaps="24px*">
						<FieldContainer title="Филиал">
							<TaxiServiceForm
								ref={taxiServiceFormRef}
								value={internalValue.taxiServiceId}
								language={language}
								onChange={taxiServiceFormOnChange}
							/>
						</FieldContainer>
						<FieldContainer title="Сектора">
							<MultiSelectWithModal
								disabled={internalValue.bySector}
								value={internalValue.sectorIds}
								title="Сектора"
								error={sectorMultiSelectError}
								options={sectorOptions}
								onChange={sectorMultiSelectOnChange}
							/>
						</FieldContainer>
						<FieldContainer title="Название">
							<NameForm
								ref={nameFormRef}
								placeholder="Название объекта"
								value={internalValue.name}
								onChange={nameFormOnChange}
							/>
						</FieldContainer>
					</Column>
				</>
			);
		},
	),
	InternalController,
);

declare namespace Form {
	interface Value {
		taxiServiceId?: number;
		sectorIds?: (number | "outside")[];

		name?: NameForm.Value;

		bySector: boolean;
	}

	interface PropsBase {
		language: Language;
	}

	interface PropsBaseWithController extends PropsBase {
		controller: InternalController;
	}

	type InputifiedPropsBase = PropsBase & InputifiedComponentProps<Value>;

	type Props = PropsBaseWithController & InputifiedPropsBase;

	type Controller = InternalController;
}

export default Form;
