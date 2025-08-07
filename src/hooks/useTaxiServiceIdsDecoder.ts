import { useCallback, useMemo } from "react";
import TaxiService from "../services/TaxiService";
import useModelSubscribe from "./useModelSubscribe";
import useCompanyIdsDecoder from "./useCompanyIdsDecoder";
import mapByKey from "../utils/mapByKey";

type EncodedIds = number[] | ["all"];

function isAllIds(taxiServices: EncodedIds): taxiServices is ["all"] {
	return taxiServices[0] === "all";
}

function useTaxiServiceIdsDecoder({
	allowedTaxiServiceIds,
}: useTaxiServiceIdsDecoder.Options = {}) {
	const decodeCompanyIds = useCompanyIdsDecoder();

	const taxiServiceData = useModelSubscribe({}, TaxiService);

	const taxiServices = useMemo(
		() => taxiServiceData?.cache ?? [],
		[taxiServiceData?.cache],
	);

	const taxiServiceById = useMemo(
		() => mapByKey(taxiServices, "id"),
		[taxiServices],
	);

	const availableTaxiServicesIds = useMemo(
		() =>
			taxiServices
				.map((taxiService) => taxiService.id)
				.filter(
					(taxiServiceId) =>
						allowedTaxiServiceIds?.includes(taxiServiceId) ?? true,
				),
		[allowedTaxiServiceIds, taxiServices],
	);

	const decoder = useCallback(
		(companyIds: EncodedIds, taxiServiceIds: EncodedIds) => {
			const decodedCompanyIds = decodeCompanyIds(companyIds);

			if (isAllIds(companyIds) && isAllIds(taxiServiceIds))
				return availableTaxiServicesIds;

			if (isAllIds(taxiServiceIds))
				return availableTaxiServicesIds.filter((taxiServiceId) =>
					decodedCompanyIds.includes(
						taxiServiceById[taxiServiceId].company.id,
					),
				);

			return availableTaxiServicesIds.filter((taxiServiceId) =>
				taxiServiceIds.includes(taxiServiceId),
			);
		},
		[availableTaxiServicesIds, decodeCompanyIds, taxiServiceById],
	);

	return decoder;
}

declare namespace useTaxiServiceIdsDecoder {
	interface Options {
		allowedTaxiServiceIds?: number[];
	}
}

export default useTaxiServiceIdsDecoder;
