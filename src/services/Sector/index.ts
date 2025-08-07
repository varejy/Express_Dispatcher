/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

import { LatLngLiteral } from "leaflet";
import { clone, defaults, isEqual } from "lodash";
import { getPRPC } from "../../hooks/usePRPC";
import ModelService from "../../redux/services/ModelService";
import sectors from "../../redux/reducers/sectors";
import { destroyOne } from "./utils";
import Language from "../Language";
import ServiceSubscribeOptionsBase from "../../types/ServiceSubscribeOptionsBase";
import createRPCQuery from "../../utils/createRPCQuery.util";

class Sector extends ModelService<
	Sector.SubscribeOptions,
	Sector.Model,
	"sectors"
>(sectors, (state) => state.sectors) {
	static defaultSharedOptions: Sector.SharedOptions = {
		deprecate: true,
	};

	static fromResponse(data: any): Sector.Model {
		return {
			id: data.id,

			taxiServiceId: data.taxiService.id,

			position: new Date(data.position),
			name: data.name,
			vertices: data.vertices[0].slice(0, -1),
			isMaxSpeedEnabled: data.isMaxSpeedEnabled,
			maxSpeed: data.maxSpeed,

			active: data.active,
			availableForExecutor: data.availableForExecutor,
			isParking: data.isParking,
			isPriceZone: data.isPriceZone,

			createdAt: "",
			updatedAt: "",
			deletedAt: null,
		};
	}

	static toRequest(model: Sector.Model.New | Sector.Model.Modified): any {
		const vertices = clone(model.vertices);

		if (vertices && !isEqual(vertices[vertices.length - 1], vertices[0]))
			vertices.push(vertices[0]);

		return {
			taxiServiceId: model.taxiServiceId,

			position: model.position,
			name: model.name,
			vertices,
			isMaxSpeedEnabled: model.isMaxSpeedEnabled,
			maxSpeed: model.maxSpeed,

			active: model.active,
			availableForExecutor: model.availableForExecutor,
			isParking: model.isParking,
			isPriceZone: model.isPriceZone,
		};
	}

	static async store(
		object: Sector.Model.New,
		options?: Sector.StoreOptions,
	) {
		options = defaults(options, Sector.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		await createRPCQuery(() =>
			prpc.theirsModel.sector.create(Sector.toRequest(object)),
		);

		if (options.deprecate) Sector.deprecateAll();
	}

	static async update(
		object: Sector.Model.Modified,
		options?: Sector.UpdateOptions,
	) {
		options = defaults(options, Sector.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		await createRPCQuery(() =>
			prpc.theirsModel.sector.update(object.id, Sector.toRequest(object)),
		);

		if (options.deprecate) Sector.deprecateAll();
	}

	static async destroy(
		id: number[] | number,
		options?: Sector.DestroyOptions,
	) {
		options = defaults(options, Sector.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		if (Array.isArray(id))
			await Promise.all(id.map((id) => destroyOne(id)));
		else await destroyOne(id);

		if (options.deprecate) Sector.deprecateAll();
	}

	static Global = {
		async index(options: Sector.SubscribeOptions) {
			const prpc = getPRPC();

			if (!prpc) return null;

			const result = await createRPCQuery(() =>
				prpc.theirsModel.sector.getAll({
					limit: options.limit,
					offset: options.offset,
					query: options.query,

					taxiServiceIds: options.taxiServiceIds,

					active: options.active,
					availableForExecutor: options.availableForExecutor,
					isParking: options.isParking,

					lang: options.language,

					order: options.order,
				}),
			);

			return {
				cache: result.items.map(Sector.fromResponse),
				offset: result.pagination.offset,
				limit: result.pagination.count,
				total: result.pagination.count,
				deprecated: false,
			};
		},
	};
}

declare namespace Sector {
	interface Model {
		id: number;

		taxiServiceId: number;

		position: Date | number;
		name: Record<Language, string>;
		vertices: LatLngLiteral[];
		isMaxSpeedEnabled: boolean;
		maxSpeed: number;

		active: boolean;
		availableForExecutor: boolean;
		isParking: boolean;
		isPriceZone: boolean;

		createdAt: string;
		updatedAt: string;
		deletedAt: string | null;
	}

	interface SubscribeOptions
		extends ServiceSubscribeOptionsBase<Sector.Model> {
		language?: Language;
		taxiServiceIds?: number[];

		active?: boolean;
		availableForExecutor?: boolean;
		isParking?: boolean;
	}

	interface SharedOptions {
		deprecate?: boolean;
	}

	interface StoreOptions extends SharedOptions {}
	interface UpdateOptions extends SharedOptions {}
	interface DestroyOptions extends SharedOptions {}

	namespace Model {
		type New = Omit<Model, "id" | "createdAt" | "updatedAt" | "deletedAt">;
		type Modified = Omit<Model, "createdAt" | "updatedAt" | "deletedAt">;
	}
}

export default Sector;
