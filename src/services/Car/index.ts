/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

import { defaults } from "lodash";
import { getPRPC } from "../../hooks/usePRPC";
import ModelService from "../../redux/services/ModelService";
import { destroyOne } from "./utils";
import ServiceSubscribeOptionsBase from "../../types/ServiceSubscribeOptionsBase";
import createRPCQuery from "../../utils/createRPCQuery.util";
import cars from "../../redux/reducers/_cars";
import Language from "../Language";
import TaxiService from "../TaxiService";
import Dispatcher from "../Dispatcher";
import CarModel from "../CarModel";
import CarClass from "../CarClass";
import CarColor from "../CarColor";

class Car extends ModelService<Car.SubscribeOptions, Car.Model, "cars">(
	cars,
	(state) => state._cars,
) {
	static defaultSharedOptions: Car.SharedOptions = {
		deprecate: true,
	};

	static fromResponse(data: any): Car.Model {
		return {
			id: data.id,

			taxiService: data.taxiService
				? TaxiService.fromResponse(data.taxiService)
				: undefined,
			responsibleDispatcher: data.responsibleDispatcher
				? Dispatcher.fromResponse(data.responsibleDispatcher)
				: undefined,
			class: data.carClass
				? CarClass.fromResponse(data.carClass)
				: undefined,
			color: data.color ? CarColor.fromResponse(data.color) : undefined,
			model: data.model ? CarModel.fromResponse(data.model) : undefined,

			parkNumber: data.callSign,
			notes: data.notes,

			active: data.status,

			createdAt: data.createdAt,
			updatedAt: data.updatedAt,
			deletedAt: data.deletedAt,
		};
	}

	static toRequest(model: Car.Model.New | Car.Model.Modified): any {
		return {};
	}

	// static async store(object: Car.Model.New, options?: Car.StoreOptions) {
	// 	options = defaults(options, Car.defaultSharedOptions);

	// 	const prpc = getPRPC();

	// 	if (!prpc) return;

	// 	await createRPCQuery(() =>
	// 		prpc.theirsModel.car.create(Car.toRequest(object)),
	// 	);

	// 	if (options.deprecate) Car.deprecateAll();
	// }

	// static async update(
	// 	object: Car.Model.Modified,
	// 	options?: Car.UpdateOptions,
	// ) {
	// 	options = defaults(options, Car.defaultSharedOptions);

	// 	const prpc = getPRPC();

	// 	if (!prpc) return;

	// 	await createRPCQuery(() =>
	// 		prpc.theirsModel.car.update(object.id, Car.toRequest(object)),
	// 	);

	// 	if (options.deprecate) Car.deprecateAll();
	// }

	static async destroy(id: number[] | number, options?: Car.DestroyOptions) {
		options = defaults(options, Car.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		if (Array.isArray(id))
			await Promise.all(id.map((id) => destroyOne(id)));
		else await destroyOne(id);

		if (options.deprecate) Car.deprecateAll();
	}

	static Global = {
		async index(options: Car.SubscribeOptions) {
			const prpc = getPRPC();

			if (!prpc) return null;

			const result = await createRPCQuery(() =>
				prpc.theirsModel.car.getAll({
					limit: options.limit,
					offset: options.offset,
					query: options.query,
					order: options.order,

					status: options.active,
					lang: options.language,
					taxiServiceIds: options.taxiServiceIds,
				}),
			);

			return {
				cache: result.items.map(Car.fromResponse),
				offset: result.pagination.offset,
				limit: result.pagination.count,
				total: result.pagination.count,
				deprecated: false,
			};
		},
	};
}

declare namespace Car {
	interface Model {
		id: number;

		taxiService?: TaxiService.Model;
		responsibleDispatcher?: Dispatcher.Model;
		class?: CarClass.Model;
		color?: CarColor.Model;
		model?: CarModel.Model;

		parkNumber: string;
		notes: string;

		active: boolean;

		createdAt: string;
		updatedAt: string;
		deletedAt: string | null;
	}

	interface SubscribeOptions extends ServiceSubscribeOptionsBase<Car.Model> {
		active?: boolean;
		language?: Language;
		taxiServiceIds?: number[];
	}

	interface SharedOptions {
		deprecate?: boolean;
	}

	interface StoreOptions extends SharedOptions {}
	interface UpdateOptions extends SharedOptions {}
	interface DestroyOptions extends SharedOptions {}

	namespace Model {
		type NonEditablePropertyNames =
			| "id"
			| "createdAt"
			| "updatedAt"
			| "deletedAt";

		type ModifiedPropertyNames = "schedules";

		interface ModifiedProperties {
			scheduleIds: number[];
		}

		type New = Omit<
			Model,
			ModifiedPropertyNames | NonEditablePropertyNames
		> &
			ModifiedProperties;
		type Modified = Partial<
			Omit<Model, ModifiedPropertyNames | NonEditablePropertyNames> &
				ModifiedProperties
		> &
			Pick<Model, "id">;
	}
}

export default Car;
