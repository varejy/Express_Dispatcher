import { useCallback, useMemo } from "react";
import TaxiService from "../services/TaxiService";
import useModelSubscribe from "./useModelSubscribe";
import mapByKey from "../utils/mapByKey";
import Company from "../services/Company";

function useGetCompanyIdsByTaxiServiceIds() {
	const companyData = useModelSubscribe({}, Company);

	const companies = useMemo(
		() => companyData?.cache ?? [],
		[companyData?.cache],
	);

	const companyIds = useMemo(
		() => companies.map((taxiService) => taxiService.id),
		[companies],
	);

	const taxiServiceData = useModelSubscribe({}, TaxiService);

	const taxiServices = useMemo(
		() => taxiServiceData?.cache ?? [],
		[taxiServiceData?.cache],
	);

	const taxiServiceById = useMemo(
		() => mapByKey(taxiServices, "id"),
		[taxiServices],
	);

	const getter = useCallback(
		(taxiServiceIds: number[]) =>
			companyIds.filter(
				(companyId) =>
					!!taxiServiceIds.find(
						(taxiServiceId) =>
							taxiServiceById[taxiServiceId].company.id ===
							companyId,
					),
			),
		[companyIds, taxiServiceById],
	);

	return getter;
}

export default useGetCompanyIdsByTaxiServiceIds;
