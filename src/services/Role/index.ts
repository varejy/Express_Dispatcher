/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

// eslint-disable-next-line import/no-unresolved
import { ModelEventMeta } from "@node-elion/utils/dist/types/modelEvent";
import { ModelEvent } from "@node-elion/utils";
import ServiceSubscribeOptionsBase from "../../types/ServiceSubscribeOptionsBase";
import Language from "../Language";
import RequiredProperties from "../../types/RequiredProperties";
import Card from "../Card";
import Base from "../Base";

interface ServiceSubscribeOnUpdateData<Model> {
	models: Model[];
	metadataState: ModelEventMeta;
}

type OnUpdate<Model> = (
	data: ServiceSubscribeOnUpdateData<Model>,
) => void | Promise<void>;

interface Subscription<Options> {
	unsubscribe(): Promise<void>;
	update(options: Options): Promise<void>;
}

class Role extends Base {
	public static Card = new Card((prpc) => prpc.theirsModel.role.card);

	public static fromResponse(data: any): Role.Model {
		return {
			id: data.id,

			dispatcherIds: data.roleToDispatchers?.map(
				(toDispatcher) => toDispatcher.dispatcher.id,
			),
			executorIds: data.roleToExecutors?.map(
				(toExecutor) => toExecutor.executor.id,
			),
			serviceIds: data.roleToServices?.map(
				(toService) => toService.service.id,
			),
			taxiServiceIds: data.roleToTaxiServices?.map(
				(toTaxiService) => toTaxiService.taxiService.id,
			),

			name: data.name.ru,
			description: data.description,
			permissions: data.permissions,
			additionalFields: data.additionalFields,

			active: data.active,
			assignableTo: data.assignableTo,
			default: data.default,

			createdAt: data.createdAt,
			updatedAt: data.updatedAt,
			deletedAt: data.deletedAt,
		};
	}

	public static toRequest(model: Role.Model.New | Role.Model.Modified): any {
		return {
			dispatcherIds: model.dispatcherIds,
			executorIds: model.executorIds,
			serviceIds: model.serviceIds,
			taxiServiceIds: model.taxiServiceIds,

			name: {
				en: model.name,
				uk: model.name,
				ru: model.name,
			},

			description: model.description,
			permissions: model.permissions,
			additionalFields: model.additionalFields,

			active: model.active,
			assignableTo: model.assignableTo,
			default: model.default,
		};
	}

	public static async store(object: Role.Model.New) {
		this.request((prpc) =>
			prpc.theirsModel.role.create(Role.toRequest(object)),
		);
	}

	public static async update(object: Role.Model.Modified) {
		this.request((prpc) =>
			prpc.theirsModel.role.update(object.id, Role.toRequest(object)),
		);
	}

	public static async destroy(id: number[] | number) {
		if (Array.isArray(id))
			await Promise.all(id.map((id) => this.destroyOne(id)));
		else await this.destroyOne(id);
	}

	public static async subscribe(
		options: Role.SubscribeOptions,
		onUpdate: OnUpdate<Role.Model>,
	): Promise<Subscription<Role.SubscribeOptions> | null> {
		const subscription = await this.request((prpc) => {
			const modelEventConstructor = new ModelEvent.ModelEventConstructor({
				onUpdate: (state) => {
					console.log("state", state);

					onUpdate({
						...state,

						models: state.models.map(this.fromResponse),
					});
				},
			});

			return prpc.theirsModel.role.subscribe({
				params: this.optionsToRequest(options),
				ping: () => true,
				onEvent: (event) => {
					modelEventConstructor.onEvent(event);
				},
			});
		});

		return {
			unsubscribe: () => subscription.unsubscribe(),
			update: (options: Role.SubscribeOptions) =>
				subscription.update(this.optionsToRequest(options)),
		} as Subscription<Role.SubscribeOptions>;
	}

	private static async destroyOne(id: number) {
		this.request((prpc) => prpc.theirsModel.role.delete(id));
	}

	private static optionsToRequest(options: Role.SubscribeOptions) {
		return {
			limit: options.limit,
			offset: options.offset,
			query: options.query,
			order: options.order,

			active: options.active,
			assignableTo: options.assignableTo,
			lang: options.language,
			taxiServiceIds: options.taxiServiceIds,
		};
	}
}

declare namespace Role {
	type AssignableTo = "dispatcher" | "executor";

	interface Model {
		id: number;

		dispatcherIds?: number[];
		executorIds?: number[];
		serviceIds?: number[];
		taxiServiceIds?: number[];

		name: string;
		description: string;
		permissions: string[];
		additionalFields?: Record<Language, any>;

		active: boolean;
		assignableTo: AssignableTo;
		default: boolean;

		createdAt: string;
		updatedAt: string;
		deletedAt: string | null;
	}

	interface SubscribeOptions extends ServiceSubscribeOptionsBase<Role.Model> {
		active?: boolean;
		assignableTo?: AssignableTo;
		language?: Language;
		taxiServiceIds?: number[];
	}

	namespace Model {
		type New = Omit<Model, "id" | "createdAt" | "updatedAt" | "deletedAt">;
		type Modified = RequiredProperties<
			Partial<Omit<Model, "createdAt" | "updatedAt" | "deletedAt">>,
			"id"
		>;
	}
}

export default Role;
