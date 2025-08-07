import React, { Dispatch, FC, useMemo } from "react";
import { MultiSelect } from "uikit";
import { isEqual } from "lodash";
import Filters from "../../pages/PreferencesPages/components/ScreenDirectory/components/Objects/components/Header/components/Filters";
import Map from "../../redux/services/Map";
import useModelSubscribe from "../../hooks/useModelSubscribe";
import Company from "../../services/Company";
import TaxiService from "../../services/TaxiService";

function isAllCompanies(
	companies: Filters.Props["companies"],
): companies is ["all"] {
	return companies[0] === "all";
}

function isAllTaxiServices(
	taxiServices: Filters.Props["taxiServices"],
): taxiServices is ["all"] {
	return taxiServices[0] === "all";
}

const CompaniesAndTaxiServicesFilter: FC<
	CompaniesAndTaxiServicesFilter.Props
> = ({
	companies: selectedCompanies,
	taxiServices: selectedTaxiServices,

	language,

	onChangeCompanies,
	onChangeTaxiServices,
}) => {
	const companies = useModelSubscribe({}, Company)?.cache;
	const taxiServices = useModelSubscribe({}, TaxiService)?.cache;

	const processedSelectedCompanies = useMemo(
		() =>
			isAllCompanies(selectedCompanies)
				? companies?.map((company) => company.id) ?? []
				: selectedCompanies,
		[companies, selectedCompanies],
	);

	const processedSelectedTaxiServices = useMemo(
		() =>
			isAllTaxiServices(selectedTaxiServices)
				? taxiServices
						?.filter((taxiService) =>
							processedSelectedCompanies.includes(
								taxiService.company.id,
							),
						)
						.map((taxiService) => taxiService.id) ?? []
				: selectedTaxiServices,
		[selectedTaxiServices, taxiServices, processedSelectedCompanies],
	);

	const taxiServicesById = useMemo(
		() =>
			taxiServices?.reduce((accumulator, taxiService) => {
				accumulator[taxiService.id] = taxiService;

				return accumulator;
			}, {} as Record<TaxiService.Model["id"], TaxiService.Model>) ?? {},
		[taxiServices],
	);

	const companyOptions = useMemo(
		() => [
			...(companies?.map((company) => ({
				key: company.id,
				label: company.name[language],
				value: company,
			})) ?? []),
		],
		[companies, language],
	);

	const filteredTaxiServices = useMemo(
		() =>
			isAllCompanies(selectedCompanies)
				? taxiServices
				: taxiServices?.filter((taxiService) =>
						selectedCompanies.includes(taxiService.company.id),
				  ),
		[selectedCompanies, taxiServices],
	);

	const taxiServiceOptions = useMemo(
		() => [
			...(filteredTaxiServices?.map((taxiService) => ({
				key: taxiService.id,
				label: taxiService.settlement[language],
				value: taxiService,
			})) ?? []),
		],
		[filteredTaxiServices, language],
	);

	return (
		<>
			<MultiSelect<Company.Model | Company.Model[]>
				value={processedSelectedCompanies}
				placeholder="Компания"
				options={companyOptions}
				all
				onChange={(value) => {
					let newCompanies: number[] | ["all"];

					if (
						companyOptions.every((companyOption) =>
							value.includes(companyOption.key),
						)
					)
						newCompanies = ["all"];
					else {
						newCompanies = value as number[];

						if (!isAllTaxiServices(selectedTaxiServices)) {
							let newTaxiServices: number[] | ["all"] =
								processedSelectedTaxiServices.filter(
									(taxiServiceId) =>
										(newCompanies as number[]).includes(
											taxiServicesById[taxiServiceId]
												.company.id,
										),
								);

							const allPossibleTaxiServices =
								taxiServices
									?.filter((taxiService) =>
										(newCompanies as number[]).includes(
											taxiService.company.id,
										),
									)
									.map((taxiService) => taxiService.id) ?? [];

							if (
								isEqual(
									allPossibleTaxiServices,
									newTaxiServices,
								)
							)
								newTaxiServices = ["all"];

							onChangeTaxiServices(newTaxiServices);
						}
					}
					onChangeCompanies(newCompanies);
				}}
			/>
			<MultiSelect<TaxiService | TaxiService[] | undefined>
				value={processedSelectedTaxiServices}
				placeholder="Филиал"
				options={taxiServiceOptions}
				all
				onChange={(value) => {
					let newTaxiServices: number[] | ["all"];

					if (
						taxiServiceOptions.every((taxiServiceOption) =>
							value.includes(taxiServiceOption.key),
						)
					)
						newTaxiServices = ["all"];
					else newTaxiServices = value as number[];

					onChangeTaxiServices(newTaxiServices);
				}}
			/>
		</>
	);
};

declare namespace CompaniesAndTaxiServicesFilter {
	interface Props {
		companies: Company.Model["id"][] | ["all"];
		taxiServices: TaxiService.Model["id"][] | ["all"];

		language: Map.Language;

		onChangeCompanies: Dispatch<Company.Model["id"][] | ["all"]>;
		onChangeTaxiServices: Dispatch<TaxiService.Model["id"][] | ["all"]>;
	}
}

export default CompaniesAndTaxiServicesFilter;
