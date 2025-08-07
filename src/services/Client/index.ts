/* eslint-disable no-shadow */
/* eslint-disable no-param-reassign */

import { defaults } from "lodash";
import { getPRPC } from "../../hooks/usePRPC";
import createRPCQuery from "../../utils/createRPCQuery.util";
import ModelService from "../../redux/services/ModelService";
import clients from "../../redux/reducers/clients";
import ServiceSubscribeOptionsBase from "../../types/ServiceSubscribeOptionsBase";
import { destroyOne } from "./utils";
import { Language } from "../../assets/languages/langs";
import Nullable from "../../types/Nullable";

declare namespace Client {
	type Status = "active" | "blacklist_ban" | "blacklist_warning" | "blocked";

	namespace Status {
		type Closed = "blocked" | "dismissed";
	}

	type History = History.Item[];

	namespace History {
		interface Item {
			id: number;

			user: null;

			action: "create" | "update" | "delete";
			comment: string;
			changes: Item.Change[];

			timestamp: number;
			version: number;
		}

		namespace Item {
			interface Change {
				previous: any;
				actual: any;
				field: string;
				type:
					| "update"
					| "array_item_add"
					| "array_item_remove"
					| "array_item_update";
			}
		}
	}

	export enum Group {
		main,
		additional,
	}

	interface Email {
		id: number;

		value: string;
		group?: Group;

		createdAt: string;
		updatedAt: string;
		deletedAt: string | null;
	}

	interface Phone {
		id: number;

		number: string;
		group?: number;

		createdAt: string;
		updatedAt: string;
		deletedAt: string | null;
	}

	interface Person {
		id: number;

		name: string;
		surname?: string;
		fatherName?: string;

		birthday?: Date | null;

		country?: string | null;
		city?: string | null;
		address?: string | null;

		emails?: Email[];
		phones?: Phone[];

		createdAt: string;
		updatedAt: string;
		deletedAt: string | null;
	}

	namespace Person {
		type NonEditablePropertyNames =
			| "id"
			| "createdAt"
			| "updatedAt"
			| "deletedAt";

		type ModifiedPropertyNames = "emails" | "phones";

		type New = Omit<
			Person,
			NonEditablePropertyNames | ModifiedPropertyNames
		> & {
			emails: Pick<Email, "value" | "group">[];
			phones: Pick<Phone, "number" | "group">[];
		};

		type Modified = Partial<New>;
	}

	interface AdditionalFields {
		defaultAddress?: string;
	}

	interface Company {
		id: number;
		name: Record<Language, string>;
		login: string;

		createdAt: Date;
		updatedAt: Date;
		deletedAt: Date | null;
	}

	interface ExecutorRelation {
		id: number;
		notes: string;
		status: string;

		createdAt: string;
		updatedAt: string;
		deletedAt: string | null;
	}

	interface ForbiddenExecutors extends ExecutorRelation {
		status: "forbidden";
		forbiddenExecutors: unknown;
	}
	interface UndesirableExecutors extends ExecutorRelation {
		status: "undesirable";
		undesirableExecutors: unknown;
	}
	interface PriorityExecutors extends ExecutorRelation {
		status: "priority";
		priorityExecutors: unknown;
	}

	interface CarClass {
		id: number;
		name: Record<Language, string>;
		active: boolean;
		default: boolean;
		position: string; // '2023-06-12T14:01:59.091Z',

		createdAt: string;
		updatedAt: string;
		deletedAt: string | null;
	}

	interface Model {
		id: number;

		companyId: number;
		carClass?: CarClass;
		defaultTaxiServiceId: number;

		person: Person;

		login: string;
		gender: string;
		status: Status;
		notes: string;

		isBlockedApp: boolean;
		isBlockedCabinet: boolean;
		smsNotifications: boolean;
		additionalFields: AdditionalFields;

		customerToForbiddenExecutors: ForbiddenExecutors[];
		customerToUndesirableExecutors: UndesirableExecutors[];
		customerToPriorityExecutors: PriorityExecutors[];

		// avatarFile: File;
		// otherFiles: File[];
		// downloadedFiles: File[];

		passengers: any[];
		customerToPaymentTypes: any[];
		customerToCustomerCompanies: any[];

		createdAt: string;
		updatedAt: string;
		deletedAt: string | null;
	}

	interface SubscribeOptions
		extends ServiceSubscribeOptionsBase<Client.Model> {}

	interface SharedOptions {
		deprecate?: boolean;
	}

	interface StoreOptions extends SharedOptions {}
	interface UpdateOptions extends SharedOptions {}
	interface DestroyOptions extends SharedOptions {}

	namespace Model {
		export interface CreateParams {
			companyId: number | undefined; // required for creation

			name?: string;
			surname?: string;
			fatherName?: string;
			birthday?: Date;
			city?: string;
			country?: string;
			address?: string;

			phones: Pick<Phone, "number" | "group">[];
			emails: Pick<Email, "value" | "group">[];

			login?: string;
			password?: string;
			gender?: string;
			status?: Status;
			notes?: string;

			carClassId?: number;
			defaultTaxiServiceId?: number;

			// avatarFileId?: number;
			// otherFileIds?: number[];

			forbiddenExecutors?: ForbiddenExecutors[];
			undesirableExecutors?: UndesirableExecutors[];
			priorityExecutors?: PriorityExecutors[];

			isBlockedApp?: boolean;
			isBlockedCabinet?: boolean;
			smsNotifications?: boolean;

			additionalFields?: AdditionalFields;
		}

		export type UpdateParams = Partial<CreateParams>;

		type NonEditablePropertyNames =
			| "id"
			| "createdAt"
			| "updatedAt"
			| "deletedAt";

		type ModifiedPropertyNames = "person";

		type PartialNewPropertyNames =
			| "gender"
			| "status"
			| "notes"
			| "company"
			| "carClass"
			| "avatarFile"
			| "otherFiles"
			| "customerToForbiddenExecutors"
			| "customerToUndesirableExecutors"
			| "customerToPriorityExecutors"
			| "isBlockedApp"
			| "isBlockedCabinet"
			| "smsNotifications"
			| "additionalFields";

		type New = Required<Pick<Model, "companyId">> &
			Partial<
				Pick<
					Model,
					| "companyId"
					| "carClass"
					| "defaultTaxiServiceId"
					//
					// | "avatarFile"
					// | "otherFiles"
					//
					| "customerToForbiddenExecutors"
					| "customerToUndesirableExecutors"
					| "customerToPriorityExecutors"
					//
					| "status"
					| "gender"
					| "notes"
					| "login"
					//
					| "isBlockedApp"
					| "isBlockedCabinet"
					| "smsNotifications"
					//
					| "additionalFields"
				>
			> & {
				password?: string;
				person: Person.New;
			};

		type Modified = Pick<Model, "id"> &
			Partial<
				Omit<
					Model,
					NonEditablePropertyNames | ModifiedPropertyNames
				> & {
					password?: string;
					person: Person.Modified;
				}
			>;
	}
}
class Client extends ModelService<
	Client.SubscribeOptions,
	Client.Model,
	"clients"
>(clients, (state) => state.clients) {
	static defaultSharedOptions: Client.SharedOptions = {
		deprecate: true,
	};

	static fromResponse(data: any): Client.Model {
		console.log("response:", data);

		return {
			id: data.id,

			companyId: data.company?.id,
			carClass: data.carClass,
			defaultTaxiServiceId: data.defaultTaxiService?.id,

			person: data.person,

			login: data.login,
			gender: data.gender,
			status: data.status,
			notes: data.notes || "",

			isBlockedApp: data.isBlockedApp,
			isBlockedCabinet: data.isBlockedCabinet,
			smsNotifications: data.smsNotifications,
			additionalFields: {
				defaultAddress: data.additionalFields?.defaultAddress,

				...data.additionalFields,
			},

			customerToForbiddenExecutors: data.customerToForbiddenExecutors,
			customerToUndesirableExecutors: data.customerToUndesirableExecutors,
			customerToPriorityExecutors: data.customerToPriorityExecutors,

			// avatarFile: File;
			// otherFiles: data.otherFiles,
			// downloadedFiles: data.downloadedFiles,

			passengers: data.passengers,
			customerToPaymentTypes: data.customerToPaymentTypes,
			customerToCustomerCompanies: data.customerToCustomerCompanies,

			createdAt: data.createdAt,
			updatedAt: data.updatedAt,
			deletedAt: data.deletedAt,
		};
	}

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	static toRequest(
		model: (Client.Model.New & { id?: undefined }) | Client.Model.Modified,
	): any {
		const params: Client.Model.CreateParams = {
			companyId: model.id == null ? model.companyId : undefined,
			carClassId: model.carClass?.id,
			defaultTaxiServiceId: model.defaultTaxiServiceId,

			phones: model.person?.phones || [],
			emails: model.person?.emails || [],

			name: model.person?.name,
			surname: model.person?.surname,
			fatherName: model.person?.fatherName,
			birthday: model.person?.birthday || undefined,
			city: model.person?.city || undefined,
			country: model.person?.country || undefined,
			address: model.person?.address || undefined,

			login: model.login,
			password: model?.password,
			gender: model.gender,
			status: model.status,
			notes: model.notes,

			// avatarFileId?: model.		,
			// otherFileIds?: model.		,

			forbiddenExecutors: model.customerToForbiddenExecutors,
			undesirableExecutors: model.customerToUndesirableExecutors,
			priorityExecutors: model.customerToPriorityExecutors,

			isBlockedApp: model.isBlockedApp,
			isBlockedCabinet: model.isBlockedCabinet,
			smsNotifications: model.smsNotifications,

			additionalFields: model.additionalFields,
		};

		console.log("request:", {
			model,
			params,
		});

		return params;
	}

	static async getHistory(id: number) {
		const prpc = getPRPC();

		if (!prpc) return [];

		const result = await createRPCQuery(() =>
			prpc.theirsModel.customer.getHistory(id),
		);

		return result as unknown as Client.History;
	}

	static async store(
		object: Client.Model.New,
		options?: Client.StoreOptions,
	) {
		options = defaults(options, Client.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return null;

		const result = await createRPCQuery(() =>
			prpc.theirsModel.customer.create(Client.toRequest(object)),
		);

		if (options.deprecate) Client.deprecateAll();

		return this.fromResponse(result);
	}

	static async update(
		object: Client.Model.Modified,
		options?: Client.UpdateOptions,
	) {
		options = defaults(options, Client.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		await createRPCQuery(() =>
			prpc.theirsModel.customer.update(
				object.id,
				Client.toRequest(object),
			),
		);

		if (options.deprecate) Client.deprecateAll();
	}

	static async destroy(
		id: number[] | number,
		options?: Client.DestroyOptions,
	) {
		options = defaults(options, Client.defaultSharedOptions);

		const prpc = getPRPC();

		if (!prpc) return;

		if (Array.isArray(id))
			await Promise.all(id.map((id) => destroyOne(id)));
		else await destroyOne(id);

		if (options.deprecate) Client.deprecateAll();
	}

	static Global = {
		async index(options: Client.SubscribeOptions) {
			const prpc = getPRPC();

			if (!prpc) return null;

			const result = await createRPCQuery(() =>
				prpc.theirsModel.customer.getAll({
					limit: options.limit,
					offset: options.offset,
					order: options.order,
					query: options.query,
				}),
			);

			const cache = (result.items as any[]).map(Client.fromResponse);

			return {
				cache,
				offset: 0,
				limit: cache.length,
				total: cache.length,
				deprecated: false,
			};
		},
	};
}

export default Client;
