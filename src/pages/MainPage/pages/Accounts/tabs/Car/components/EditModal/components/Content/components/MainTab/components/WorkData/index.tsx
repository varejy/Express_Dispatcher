/* eslint-disable no-shadow */

import React, {
	Dispatch,
	RefAttributes,
	memo,
	useCallback,
	useMemo,
	useState,
} from "react";
import { Column, Row, react } from "uikit";
import useObjectEditor from "../../../../../../../../../../../../../../hooks/useObjectEditor";
import Language from "../../../../../../../../../../../../../../services/Language";
import InternalController from "./Controller";
import CompanyId from "./components/CompanyId";
import TaxiServiceId from "./components/TaxiServiceId";
import CarParkId from "./components/CarParkId";
import ResponsibleDispatcherId from "./components/ResponsibleDispatcherId";
import useCompanyIdByTaxiServiceIdDecoder from "../../../../../../../../../../../../../../hooks/useCompanyIdByTaxiServiceIdDecoder";
import useModelSubscribe from "../../../../../../../../../../../../../../hooks/useModelSubscribe";
import TaxiService from "../../../../../../../../../../../../../../services/TaxiService";

const WorkDataBase = react.withController<
	WorkData.PropsBase,
	WorkData.Controller
>(({ value, disabled, language, onChange }) => {
	const decodeCompanyIdByTaxiServiceId = useCompanyIdByTaxiServiceIdDecoder();

	const taxiServiceData = useModelSubscribe({}, TaxiService);

	const taxiServices = useMemo(
		() => taxiServiceData?.cache ?? [],
		[taxiServiceData?.cache],
	);

	const valueEditor = useObjectEditor(value, onChange);

	const taxiServiceIdValue = valueEditor.useGetter("taxiServiceId");
	const taxiServiceIdOnChange = valueEditor.useSetter("taxiServiceId");

	const companyId = useMemo(
		() =>
			typeof taxiServiceIdValue === "number"
				? decodeCompanyIdByTaxiServiceId(taxiServiceIdValue)
				: undefined,
		[decodeCompanyIdByTaxiServiceId, taxiServiceIdValue],
	);

	const [companyIdValue, setCompanyIdValue] = useState(companyId);

	const companyIdOnChange = useCallback(
		(newCompanyId: number) => {
			setCompanyIdValue(newCompanyId);

			if (
				taxiServices.find(
					(taxiService) => taxiService.id === taxiServiceIdValue,
				)?.company.id !== newCompanyId
			)
				taxiServiceIdOnChange(undefined);
		},
		[taxiServiceIdOnChange, taxiServiceIdValue, taxiServices],
	);

	const carParkIdValue = valueEditor.useGetter("carParkId");
	const carParkIdOnChange = valueEditor.useSetter("carParkId");

	const responsibleDispatcherIdValue = valueEditor.useGetter(
		"responsibleDispatcherId",
	);
	const responsibleDispatcherIdOnChange = valueEditor.useSetter(
		"responsibleDispatcherId",
	);

	return (
		<Column gaps="8px*">
			<Row gaps="8px*" sizes="1fr*">
				<CompanyId
					value={companyIdValue}
					disabled={disabled}
					language={language}
					onChange={companyIdOnChange}
				/>
				<TaxiServiceId
					value={taxiServiceIdValue}
					disabled={disabled}
					language={language}
					onChange={taxiServiceIdOnChange}
				/>
				<CarParkId
					value={carParkIdValue}
					disabled={disabled}
					taxiServiceId={0}
					onChange={carParkIdOnChange}
				/>
				<ResponsibleDispatcherId
					value={responsibleDispatcherIdValue}
					disabled={disabled}
					onChange={responsibleDispatcherIdOnChange}
				/>
			</Row>
		</Column>
	);
}, InternalController);

const WorkData = memo(WorkDataBase);

declare namespace WorkData {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value {
		taxiServiceId?: number;
		carParkId?: number;
		responsibleDispatcherId?: number;
	}

	interface PropsBase {
		value: Value;

		disabled: boolean;
		language: Language;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default WorkData;
