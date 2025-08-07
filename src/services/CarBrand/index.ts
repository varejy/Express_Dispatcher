/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

import { ModelEvent } from "@node-elion/utils";
import { getPRPC } from "../../hooks/usePRPC";
import ServiceSubscribeOptionsBase from "../../types/ServiceSubscribeOptionsBase";
import createRPCQuery from "../../utils/createRPCQuery.util";
import RequiredProperties from "../../types/RequiredProperties";
import Subscription from "../../types/Subscription";
import Base from "../Base";
import CarModel from "../CarModel";

declare namespace CarBrand {
	export interface Model {
		id: number;

		name: string;
		active: boolean;
		native: boolean;

		models: CarModel.Model[];

		createdAt: string;
		updatedAt: string;
		deletedAt: string | null;
	}

	interface SubscribeOptions
		extends ServiceSubscribeOptionsBase<CarBrand.Model> {
		active?: boolean;
		native?: boolean;
	}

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

class CarBrand extends Base {
	static defaultSharedOptions: CarBrand.SharedOptions = {
		deprecate: true,
	};

	static fromResponse(data: any): CarBrand.Model {
		return {
			id: data.id,

			name: data.name,
			active: data.active,
			native: data.native,

			models: data.models,

			updatedAt: data.updatedAt,
			createdAt: data.createdAt,
			deletedAt: data.deletedAt,
		};
	}

	static toRequest(model: CarBrand.Model.New | CarBrand.Model.Modified): any {
		return {
			name: model.name,
			active: model.active,
			native: model.native,
		};
	}

	public static async subscribe(
		options: CarBrand.SubscribeOptions,
		onUpdate: Subscription.OnUpdate<CarBrand.Model>,
	): Promise<Subscription<CarBrand.SubscribeOptions> | null> {
		const subscription = await this.request((prpc) => {
			const modelEventConstructor = new ModelEvent.ModelEventConstructor({
				onUpdate: (state) => {
					onUpdate({
						...state,

						models: state.models.map(this.fromResponse),
					});
				},
			});

			return prpc.theirsModel.car.subscribeBrands({
				params: this.optionsToRequest(options),
				ping: () => true,
				onEvent: (event) => {
					modelEventConstructor.onEvent(event);
				},
			});
		});

		return {
			unsubscribe: () => subscription.unsubscribe(),
			update: (options: CarBrand.SubscribeOptions) =>
				subscription.update(this.optionsToRequest(options)),
		} as Subscription<CarBrand.SubscribeOptions>;
	}

	private static optionsToRequest(options: CarBrand.SubscribeOptions) {
		return {
			offset: options.offset,
			limit: options.limit,
			order: options.order,
			query: options.query,

			active: options.active,
			native: options.native,
		};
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

	// 	// if (options.deprecate) CarBrand.deprecateAll();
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
		async index(options: CarBrand.SubscribeOptions) {
			const prpc = getPRPC();

			if (!prpc) return null;

			const result = await createRPCQuery(() =>
				prpc.theirsModel.car.getBrands({
					limit: options.limit,
					offset: options.offset,
					query: options.query,
					order: options.order,

					active: options.active,
				}),
			);

			return {
				cache: result.items.map(CarBrand.fromResponse),
				offset: result.pagination.offset,
				limit: result.pagination.count,
				total: result.pagination.count,
				deprecated: false,
			};
		},
	};
}

export default CarBrand;
