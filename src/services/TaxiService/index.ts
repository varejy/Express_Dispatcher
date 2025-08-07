/* eslint-disable no-param-reassign */

import { LatLngLiteral } from "leaflet";
import { cloneDeep, defaults } from "lodash";
import { getPRPC } from "../../hooks/usePRPC";
import createRPCQuery from "../../utils/createRPCQuery.util";
import ModelService from "../../redux/services/ModelService";
import Map from "../../redux/services/Map";
import taxiServices from "../../redux/reducers/taxiService";
import Company from "../Company";

class TaxiService extends ModelService<
	TaxiService.SubscribeOptions,
	TaxiService.Model,
	"taxiServices"
>(taxiServices, (state) => state.taxiService) {
	static defaultSharedOptions: TaxiService.SharedOptions = {
		deprecate: true,
	};

	static fromResponse(data: any): TaxiService.Model {
		return {
			id: data.id,

			company: Company.fromResponse(data.company),

			settlement: {
				en: data.settlement.en,
				ru: data.settlement.ru,
				uk: data.settlement.uk,
			},
			coordinates: data.settlementPoint,
			settings: cloneDeep(data.settings),

			createdAt: data.createdAt,
			updatedAt: data.updatedAt,
			deletedAt: data.deletedAt,
		};
	}

	static toRequest(model: TaxiService.Model.Modified): any {
		return {
			settings: model.settings,
		};
	}

	static async update(
		object: TaxiService.Model.Modified,
		options?: TaxiService.UpdateOptions,
	) {
		options = defaults(options, TaxiService.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		await createRPCQuery(() =>
			prpc.theirsModel.taxiService.update(
				object.id,
				TaxiService.toRequest(object),
			),
		);

		if (options.deprecate) TaxiService.deprecateAll();
	}

	static Global = {
		async index() {
			const prpc = getPRPC();

			if (!prpc) return null;

			const result = await createRPCQuery(() =>
				prpc.theirsModel.taxiService.getAll(),
			);

			const cache = (result.items as any[])
				.map(TaxiService.fromResponse)
				.sort(
					(taxiService1, taxiService2) =>
						taxiService1.id - taxiService2.id,
				);

			return {
				cache,
				offset: 0,
				limit: cache.length,
				total: cache.length,
				deprecated: false,
			};
		},
	};
}

declare namespace TaxiService {
	interface Model {
		id: number;

		company: Company.Model;

		settlement: Record<Map.Language, string>;
		coordinates: LatLngLiteral;
		settings: Record<string, any>;

		createdAt: string | null;
		updatedAt: string | null;
		deletedAt: string | null;
	}

	interface SubscribeOptions {}

	interface SharedOptions {
		deprecate?: boolean;
	}

	interface StoreOptions extends SharedOptions {}
	interface UpdateOptions extends SharedOptions {}
	interface DestroyOptions extends SharedOptions {}

	namespace Model {
		// type New = Omit<Model, "id" | "createdAt" | "updatedAt" | "deletedAt">;
		type Modified = Partial<
			Omit<Model, "createdAt" | "updatedAt" | "deletedAt">
		>;
	}
}

export default TaxiService;
