/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

import { defaults } from "lodash";
import { getPRPC } from "../../hooks/usePRPC";
import ModelService from "../../redux/services/ModelService";
import { destroyOne } from "./utils";
import ServiceSubscribeOptionsBase from "../../types/ServiceSubscribeOptionsBase";
import createRPCQuery from "../../utils/createRPCQuery.util";
import executors from "../../redux/reducers/executors";
import RequiredProperties from "../../types/RequiredProperties";
import Person from "../Person";
import Language from "../Language";
import { SortingOrder } from "../../types/SortingOrder";
import Role from "../Role";

class Executor extends ModelService<
	Executor.SubscribeOptions,
	Executor.Model,
	"executors"
>(executors, (state) => state.executors) {
	static defaultSharedOptions: Executor.SharedOptions = {
		deprecate: true,
	};

	static fromResponse(data: any): Executor.Model {
		return {
			id: data.id,

			taxiServiceId: data.taxiService?.id,
			roleIds: data.executorToRoles?.map((toRole) => toRole.role.id),

			roles: data.executorToRoles?.map((toRole) =>
				Role.fromResponse(toRole.role),
			),

			person: data.person ? Person.fromResponse(data.person) : undefined,

			alias: data.callSign,

			active: data.status,

			createdAt: data.createdAt,
			updatedAt: data.updatedAt,
			deletedAt: data.deletedAt,
		};
	}

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	static toRequest(model: Executor.Model.New | Executor.Model.Modified): any {
		return {};
	}

	static async store(
		object: Executor.Model.New,
		options?: Executor.StoreOptions,
	) {
		options = defaults(options, Executor.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		await createRPCQuery(() =>
			prpc.theirsModel.role.create(Executor.toRequest(object)),
		);

		if (options.deprecate) Executor.deprecateAll();
	}

	static async update(
		object: Executor.Model.Modified,
		options?: Executor.UpdateOptions,
	) {
		options = defaults(options, Executor.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		await createRPCQuery(() =>
			prpc.theirsModel.role.update(object.id, Executor.toRequest(object)),
		);

		if (options.deprecate) Executor.deprecateAll();
	}

	static async destroy(
		id: number[] | number,
		options?: Executor.DestroyOptions,
	) {
		options = defaults(options, Executor.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		if (Array.isArray(id))
			await Promise.all(id.map((id) => destroyOne(id)));
		else await destroyOne(id);

		if (options.deprecate) Executor.deprecateAll();
	}

	static Global = {
		async index(options: Executor.SubscribeOptions) {
			const prpc = getPRPC();

			if (!prpc) return null;

			const request: Record<string, any> = {
				limit: options.limit,
				offset: options.offset,
				query: options.query,
				order: options.order,
				lang: options.language,
				taxiServiceIds: options.taxiServiceIds,
			};

			if (options.order) {
				request.order = {};

				if (options.order.fullName)
					request.order.name = options.order.fullName.toUpperCase();

				if (options.order.alias)
					request.order.callSign = options.order.alias.toUpperCase();

				if (options.order.taxiService)
					request.order.taxiService =
						options.order.taxiService.toUpperCase();
			}

			const result = await createRPCQuery(() =>
				prpc.theirsModel.executor.getAll(request),
			);

			return {
				cache: result.items.map(Executor.fromResponse),
				offset: result.pagination.offset,
				limit: result.pagination.count,
				total: result.pagination.count,
				deprecated: false,
			};
		},
	};
}

declare namespace Executor {
	interface Model {
		id: number;

		taxiServiceId?: number;
		roleIds?: number[];

		roles?: Role.Model[];

		person?: Person.Model;

		alias: string;

		active: boolean;

		createdAt: string;
		updatedAt: string;
		deletedAt: string | null;
	}

	interface SubscribeOptions
		extends Omit<ServiceSubscribeOptionsBase<Executor.Model>, "order"> {
		language?: Language;
		taxiServiceIds?: number[];

		order?: {
			fullName?: SortingOrder;
			alias?: SortingOrder;
			taxiService?: SortingOrder;
		};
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

export default Executor;
