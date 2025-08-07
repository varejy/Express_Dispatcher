/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

import { getPRPC } from "../../hooks/usePRPC";
import ModelService from "../../redux/services/ModelService";
import ServiceSubscribeOptionsBase from "../../types/ServiceSubscribeOptionsBase";
import createRPCQuery from "../../utils/createRPCQuery.util";
import RequiredProperties from "../../types/RequiredProperties";
import { SortingOrder } from "../../types/SortingOrder";
import carColors from "../../redux/reducers/carColors";

declare namespace CarColor {
	export interface Model {
		id: number;

		name: string;
		value: number;

		active: boolean;

		createdAt: string;
		updatedAt: string;
		deletedAt: string | null;
	}

	interface SubscribeOptions
		extends ServiceSubscribeOptionsBase<CarColor.Model> {}

	interface SharedOptions {
		deprecate?: boolean;
	}

	interface StoreOptions extends SharedOptions {}
	interface UpdateOptions extends SharedOptions {}
	interface DestroyOptions extends SharedOptions {}

	namespace Model {
		type New = Omit<Model, "id" | "createdAt" | "updatedAt" | "deletedAt">;
		type Modified = RequiredProperties<
			Partial<Omit<Model, "createdAt" | "updatedAt" | "deletedAt">>,
			"id"
		>;
	}
}

class CarColor extends ModelService<
	CarColor.SubscribeOptions,
	CarColor.Model,
	"carColors"
>(carColors, (state) => state.carColors) {
	static defaultSharedOptions: CarColor.SharedOptions = {
		deprecate: true,
	};

	static fromResponse(data: any): CarColor.Model {
		return {
			id: data.id,

			name: data.name.uk,
			value: data.value,

			active: data.active,

			updatedAt: data.updatedAt,
			createdAt: data.createdAt,
			deletedAt: data.deletedAt,
		};
	}

	static toRequest(model: CarColor.Model.New | CarColor.Model.Modified): any {
		return {};
	}

	// static async store(
	// 	object: CarColor.Model.New,
	// 	options?: CarColor.StoreOptions,
	// ) {
	// 	options = defaults(options, CarColor.defaultSharedOptions);

	// 	const prpc = getPRPC();

	// 	if (!prpc) return;

	// 	await createRPCQuery(() =>
	// 		prpc.theirsModel.brand.create(CarColor.toRequest(object)),
	// 	);

	// 	if (options.deprecate) CarColor.deprecateAll();
	// }

	// static async update(
	// 	object: CarColor.Model.Modified,
	// 	options?: CarColor.UpdateOptions,
	// ) {
	// 	options = defaults(options, CarColor.defaultSharedOptions);

	// 	const prpc = getPRPC();

	// 	if (!prpc) return;

	// 	await createRPCQuery(() =>
	// 		prpc.theirsModel.brand.update(
	// 			object.id,
	// 			CarColor.toRequest(object),
	// 		),
	// 	);

	// 	if (options.deprecate) CarColor.deprecateAll();
	// }

	// static async destroy(
	// 	id: number[] | number,
	// 	options?: CarColor.DestroyOptions,
	// ) {
	// 	options = defaults(options, CarColor.defaultSharedOptions);

	// 	const prpc = getPRPC();

	// 	if (!prpc) return;

	// 	if (Array.isArray(id))
	// 		await Promise.all(id.map((id) => destroyOne(id)));
	// 	else await destroyOne(id);

	// 	if (options.deprecate) CarColor.deprecateAll();
	// }

	static Global = {
		async index(options: CarColor.SubscribeOptions) {
			const prpc = getPRPC();

			if (!prpc) return null;

			const result = await createRPCQuery(() =>
				prpc.theirsModel.car.getBrands({
					limit: options.limit,
					offset: options.offset,
					query: options.query,
					order: options.order,
				}),
			);

			return {
				cache: result.items.map(CarColor.fromResponse),
				offset: result.pagination.offset,
				limit: result.pagination.count,
				total: result.pagination.count,
				deprecated: false,
			};
		},
	};
}

export default CarColor;
