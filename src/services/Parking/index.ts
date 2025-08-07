/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

import { LatLngLiteral } from "leaflet";
import { clone, defaults, isEqual } from "lodash";
import { getPRPC } from "../../hooks/usePRPC";
import ModelService from "../../redux/services/ModelService";
import { destroyOne } from "./utils";
import Language from "../Language";
import ServiceSubscribeOptionsBase from "../../types/ServiceSubscribeOptionsBase";
import createRPCQuery from "../../utils/createRPCQuery.util";
import parkings from "../../redux/reducers/parkings";

class Parking extends ModelService<
	Parking.SubscribeOptions,
	Parking.Model,
	"parkings"
>(parkings, (state) => state.parkings) {
	static defaultSharedOptions: Parking.SharedOptions = {
		deprecate: true,
	};

	static fromResponse(data: any): Parking.Model {
		const sectorIds = data.parkingToSectors.map(
			(parkingToSector) => parkingToSector.sector.id,
		) as (number | "outside")[];

		if (data.outside) sectorIds.unshift("outside");

		return {
			id: data.id,

			taxiServiceId: data.taxiService.id,
			sectorIds,

			position: new Date(data.position),
			name: data.name,
			vertices: data.vertices[0].slice(0, -1),

			active: data.status,
			bySector: data.bySector,

			createdAt: "",
			updatedAt: "",
			deletedAt: null,
		};
	}

	static toRequest(model: Parking.Model.New | Parking.Model.Modified): any {
		const vertices = clone(model.vertices);

		if (vertices && !isEqual(vertices[vertices.length - 1], vertices[0]))
			vertices.push(vertices[0]);

		const outside = model.sectorIds.includes("outside");
		const sectorIds = model.sectorIds.filter(
			(sectorId) => sectorId !== "outside",
		);

		return {
			taxiServiceId: model.taxiServiceId,
			sectorIds,

			position: model.position,
			name: model.name,
			vertices,

			status: model.active,
			outside,
		};
	}

	static async store(
		object: Parking.Model.New,
		options?: Parking.StoreOptions,
	) {
		options = defaults(options, Parking.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		await createRPCQuery(() =>
			prpc.theirsModel.parking.create(Parking.toRequest(object)),
		);

		if (options.deprecate) Parking.deprecateAll();
	}

	static async update(
		object: Parking.Model.Modified,
		options?: Parking.UpdateOptions,
	) {
		options = defaults(options, Parking.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		await createRPCQuery(() =>
			prpc.theirsModel.parking.update(
				object.id,
				Parking.toRequest(object),
			),
		);

		if (options.deprecate) Parking.deprecateAll();
	}

	static async destroy(
		id: number[] | number,
		options?: Parking.DestroyOptions,
	) {
		options = defaults(options, Parking.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		if (Array.isArray(id))
			await Promise.all(id.map((id) => destroyOne(id)));
		else await destroyOne(id);

		if (options.deprecate) Parking.deprecateAll();
	}

	static Global = {
		async index(options: Parking.SubscribeOptions) {
			const prpc = getPRPC();

			if (!prpc) return null;

			const result = await createRPCQuery(() =>
				prpc.theirsModel.parking.getAll({
					limit: options.limit,
					offset: options.offset,
					query: options.query,

					taxiServiceIds: options.taxiServiceIds,

					status: options.active,

					lang: options.language,

					order: options.order,
				}),
			);

			return {
				cache: result.items.map(Parking.fromResponse),
				offset: result.pagination.offset,
				limit: result.pagination.count,
				total: result.pagination.count,
				deprecated: false,
			};
		},
	};
}

declare namespace Parking {
	interface Model {
		id: number;

		taxiServiceId: number;
		sectorIds: (number | "outside")[];

		position: Date | number;
		name: Record<Language, string>;
		vertices: LatLngLiteral[];

		active: boolean;
		bySector: boolean;

		createdAt: string;
		updatedAt: string;
		deletedAt: string | null;
	}

	interface SubscribeOptions
		extends ServiceSubscribeOptionsBase<Parking.Model> {
		taxiServiceIds?: number[];
		sectorIds?: number[];

		language?: Language;

		active?: boolean;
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
			"id" | "createdAt" | "updatedAt" | "deletedAt" | "bySector"
		>;
		type Modified = Omit<
			Model,
			"createdAt" | "updatedAt" | "deletedAt" | "bySector"
		>;
	}
}

export default Parking;
