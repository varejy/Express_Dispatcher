/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

import { defaults } from "lodash";
import { getPRPC } from "../../hooks/usePRPC";
import ModelService from "../../redux/services/ModelService";
import { destroyOne } from "./utils";
import ServiceSubscribeOptionsBase from "../../types/ServiceSubscribeOptionsBase";
import createRPCQuery from "../../utils/createRPCQuery.util";
import services from "../../redux/reducers/services";
import RequiredProperties from "../../types/RequiredProperties";
import Language from "../Language";
import TaxiService from "../TaxiService";

class Service extends ModelService<
	Service.SubscribeOptions,
	Service.Model,
	"services"
>(services, (state) => state.services) {
	static defaultSharedOptions: Service.SharedOptions = {
		deprecate: true,
	};

	static fromResponse(data: any): Service.Model {
		return {
			id: data.id,

			taxiServices: data.serviceToTaxiServices.map((toTaxiService) =>
				TaxiService.fromResponse(toTaxiService.taxiService),
			),

			name: data.name,

			createdAt: data.createdAt,
			updatedAt: data.updatedAt,
			deletedAt: data.deletedAt,
		};
	}

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	static toRequest(model: Service.Model.New | Service.Model.Modified): any {
		return {};
	}

	static async store(
		object: Service.Model.New,
		options?: Service.StoreOptions,
	) {
		options = defaults(options, Service.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		await createRPCQuery(() =>
			prpc.theirsModel.role.create(Service.toRequest(object)),
		);

		if (options.deprecate) Service.deprecateAll();
	}

	static async update(
		object: Service.Model.Modified,
		options?: Service.UpdateOptions,
	) {
		options = defaults(options, Service.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		await createRPCQuery(() =>
			prpc.theirsModel.role.update(object.id, Service.toRequest(object)),
		);

		if (options.deprecate) Service.deprecateAll();
	}

	static async destroy(
		id: number[] | number,
		options?: Service.DestroyOptions,
	) {
		options = defaults(options, Service.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		if (Array.isArray(id))
			await Promise.all(id.map((id) => destroyOne(id)));
		else await destroyOne(id);

		if (options.deprecate) Service.deprecateAll();
	}

	static Global = {
		async index(options: Service.SubscribeOptions) {
			const prpc = getPRPC();

			if (!prpc) return null;

			const result = await createRPCQuery(() =>
				prpc.theirsModel.service.getAll({
					limit: options.limit,
					offset: options.offset,
					query: options.query,
					order: options.order,

					taxiServiceIds: options.taxiServiceIds,
					availableForExecutor: options.availableForExecutor,
					availableForCar: options.availableForCar,
				}),
			);

			return {
				cache: result.items.map(Service.fromResponse),
				offset: result.pagination.offset,
				limit: result.pagination.count,
				total: result.pagination.count,
				deprecated: false,
			};
		},
	};
}

declare namespace Service {
	interface Model {
		id: number;

		taxiServices: TaxiService.Model[];

		name: Record<Language, string>;

		createdAt: string;
		updatedAt: string;
		deletedAt: string | null;
	}

	interface SubscribeOptions
		extends ServiceSubscribeOptionsBase<Service.Model> {
		taxiServiceIds?: number[];
		availableForExecutor?: boolean;
		availableForCar?: boolean;
	}

	interface SharedOptions {
		deprecate?: boolean;
	}

	interface StoreOptions extends SharedOptions {}
	interface UpdateOptions extends SharedOptions {}
	interface DestroyOptions extends SharedOptions {}

	namespace Model {
		type New = Omit<
			Model,
			"id" | "default" | "createdAt" | "updatedAt" | "deletedAt"
		>;
		type Modified = RequiredProperties<
			Partial<
				Omit<Model, "default" | "createdAt" | "updatedAt" | "deletedAt">
			>,
			"id"
		>;
	}
}

export default Service;
