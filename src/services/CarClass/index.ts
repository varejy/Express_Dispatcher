/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

import { getPRPC } from "../../hooks/usePRPC";
import ModelService from "../../redux/services/ModelService";
import ServiceSubscribeOptionsBase from "../../types/ServiceSubscribeOptionsBase";
import createRPCQuery from "../../utils/createRPCQuery.util";
import carClasses from "../../redux/reducers/carClasses";
import RequiredProperties from "../../types/RequiredProperties";

declare namespace CarClass {
	export interface Model {
		id: number;

		name: string;

		active: boolean;
		default: boolean;

		createdAt: string;
		updatedAt: string;
		deletedAt: string | null;
	}

	interface SubscribeOptions
		extends ServiceSubscribeOptionsBase<CarClass.Model> {}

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

class CarClass extends ModelService<
	CarClass.SubscribeOptions,
	CarClass.Model,
	"carClasses"
>(carClasses, (state) => state.carClasses) {
	static defaultSharedOptions: CarClass.SharedOptions = {
		deprecate: true,
	};

	static fromResponse(data: any): CarClass.Model {
		return {
			id: data.id,

			name: data.name.uk,

			active: data.active,
			default: data.default,

			updatedAt: data.updatedAt,
			createdAt: data.createdAt,
			deletedAt: data.deletedAt,
		};
	}

	static toRequest(model: CarClass.Model.New | CarClass.Model.Modified): any {
		return {};
	}

	// static async store(
	// 	object: CarBrand.Model.New,
	// 	options?: CarBrand.StoreOptions,
	// ) {
	// 	options = defaults(options, CarBrand.defaultSharedOptions);

	// 	const prpc = getPRPC();

	// 	if (!prpc) return;

	// 	await createRPCQuery(() =>
	// 		prpc.theirsModel.brand.create(CarBrand.toRequest(object)),
	// 	);

	// 	if (options.deprecate) CarBrand.deprecateAll();
	// }

	// static async update(
	// 	object: CarBrand.Model.Modified,
	// 	options?: CarBrand.UpdateOptions,
	// ) {
	// 	options = defaults(options, CarBrand.defaultSharedOptions);

	// 	const prpc = getPRPC();

	// 	if (!prpc) return;

	// 	await createRPCQuery(() =>
	// 		prpc.theirsModel.brand.update(
	// 			object.id,
	// 			CarBrand.toRequest(object),
	// 		),
	// 	);

	// 	if (options.deprecate) CarBrand.deprecateAll();
	// }

	// static async destroy(
	// 	id: number[] | number,
	// 	options?: CarBrand.DestroyOptions,
	// ) {
	// 	options = defaults(options, CarBrand.defaultSharedOptions);

	// 	const prpc = getPRPC();

	// 	if (!prpc) return;

	// 	if (Array.isArray(id))
	// 		await Promise.all(id.map((id) => destroyOne(id)));
	// 	else await destroyOne(id);

	// 	if (options.deprecate) CarBrand.deprecateAll();
	// }

	static Global = {
		async index(options: CarClass.SubscribeOptions) {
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
				cache: result.items.map(CarClass.fromResponse),
				offset: result.pagination.offset,
				limit: result.pagination.count,
				total: result.pagination.count,
				deprecated: false,
			};
		},
	};
}

export default CarClass;
