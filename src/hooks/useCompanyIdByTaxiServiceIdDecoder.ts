import { useCallback, useMemo } from "react";
import useModelSubscribe from "./useModelSubscribe";
import TaxiService from "../services/TaxiService";

function useCompanyIdByTaxiServiceIdDecoder() {
	const taxiServiceData = useModelSubscribe({}, TaxiService);

	const taxiServices = useMemo(
		() => taxiServiceData?.cache ?? [],
		[taxiServiceData?.cache],
	);

	const decoder = useCallback(
		(taxiServiceId: number) =>
			taxiServices.find((taxiService) => taxiService.id === taxiServiceId)
				?.company.id,
		[taxiServices],
	);

	return decoder;
}

export default useCompanyIdByTaxiServiceIdDecoder;
