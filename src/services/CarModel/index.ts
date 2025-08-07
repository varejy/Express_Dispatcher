/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

import { defaults } from "lodash";
import { ModelEvent } from "@node-elion/utils";
import { getPRPC } from "../../hooks/usePRPC";
import { destroyOne } from "./utils";
import ServiceSubscribeOptionsBase from "../../types/ServiceSubscribeOptionsBase";
import createRPCQuery from "../../utils/createRPCQuery.util";
import RequiredProperties from "../../types/RequiredProperties";
import { SortingOrder } from "../../types/SortingOrder";
import CarBodyType from "../CarBodyType";
import Base from "../Base";
import Subscription from "../../types/Subscription";
import CarBrand from "../CarBrand";

declare namespace CarModel {
	export interface Model {
		id: number;
		name: string;
		active: boolean;
		native: boolean;

		brand?: CarBrand.Model;
		bodyType: CarBodyType.Model;

		cars: any[]; // I've no idea wtf is this

		position: string;
		updatedAt: string;
		createdAt: string;
		deletedAt: string | null;
	}

	interface SubscribeOptions
		extends Omit<ServiceSubscribeOptionsBase<CarModel.Model>, "order"> {
		order?: Partial<Record<keyof Model, SortingOrder>>;

		active?: boolean;
		native?: boolean;
		brandIds?: number[];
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

class CarModel extends Base {
	static defaultSharedOptions: CarModel.SharedOptions = {
		deprecate: true,
	};

	static fromResponse(data: any): CarModel.Model {
		return {
			id: data.id,
			name: data.name,
			active: data.active,
			native: data.native,

			brand: CarBrand.fromResponse(data.brand),
			bodyType: CarBodyType.fromResponse(data.bodyType),

			cars: data.cars,

			position: data.position,
			updatedAt: data.updatedAt,
			createdAt: data.createdAt,
			deletedAt: data.deletedAt,
		};
	}

	static toRequest(model: CarModel.Model.New | CarModel.Model.Modified): any {
		return {
			name: model.name,
			active: model.active,
			native: model.native,

			brand: model.brand,
			bodyType: model.bodyType,

			cars: model.cars,

			position: model.position,
		};
	}

	static async store(
		object: CarModel.Model.New,
		options?: CarModel.StoreOptions,
	) {
		options = defaults(options, CarModel.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		await createRPCQuery(() =>
			prpc.theirsModel.car.create(CarModel.toRequest(object)),
		);

		// if (options.deprecate) CarModel.deprecateAll();
	}

	static async update(
		object: CarModel.Model.Modified,
		options?: CarModel.UpdateOptions,
	) {
		options = defaults(options, CarModel.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		await createRPCQuery(() =>
			prpc.theirsModel.car.update(object.id, CarModel.toRequest(object)),
		);

		// if (options.deprecate) CarModel.deprecateAll();
	}

	static async destroy(
		id: number[] | number,
		options?: CarModel.DestroyOptions,
	) {
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		options = defaults(options, CarModel.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		if (Array.isArray(id))
			await Promise.all(id.map((id) => destroyOne(id)));
		else await destroyOne(id);

		// if (options.deprecate) CarModel.deprecateAll();
	}

	public static async subscribe(
		options: CarModel.SubscribeOptions,
		onUpdate: Subscription.OnUpdate<CarModel.Model>,
	): Promise<Subscription<CarModel.SubscribeOptions> | null> {
		const subscription = await this.request((prpc) => {
			const modelEventConstructor = new ModelEvent.ModelEventConstructor({
				onUpdate: (state) => {
					onUpdate({
						...state,

						models: state.models.map(this.fromResponse),
					});
				},
			});

			return prpc.theirsModel.car.subscribeModels({
				params: this.optionsToRequest(options),
				ping: () => true,
				onEvent: (event) => {
					// console.log(event);

					modelEventConstructor.onEvent(event);
				},
			});
		});

		return {
			unsubscribe: () => subscription.unsubscribe(),
			update: (options: CarModel.SubscribeOptions) =>
				subscription.update(this.optionsToRequest(options)),
		} as Subscription<CarModel.SubscribeOptions>;
	}

	private static optionsToRequest(options: CarModel.SubscribeOptions) {
		return {
			offset: options.offset,
			limit: options.limit,
			order: options.order,
			query: options.query,

			active: options.active,
			native: options.native,
			brandIds: options.brandIds,
		};
	}

	static Global = {
		async index(options: CarModel.SubscribeOptions) {
			const prpc = getPRPC();

			if (!prpc) return null;

			if (options.brandIds?.length === 0)
				return {
					cache: [],
					offset: 0,
					limit: 0,
					total: 0,
					deprecated: false,
				};

			const result = await createRPCQuery(() =>
				prpc.theirsModel.car.getModels({
					limit: options.limit,
					offset: options.offset,
					query: options.query,
					order: options.order,

					active: options.active,
					native: options.native,
					brandIds: options.brandIds,
				}),
			);

			/// ////////////////////////////////////////////////////////////////////////////////////////////////////////
			console.log("CarModel response items:", result.items);
			/// ////////////////////////////////////////////////////////////////////////////////////////////////////////

			return {
				cache: result.items.map(CarModel.fromResponse),
				offset: result.pagination.offset,
				limit: result.pagination.count,
				total: result.pagination.count,
				deprecated: false,
			};
		},
	};
}

export default CarModel;
