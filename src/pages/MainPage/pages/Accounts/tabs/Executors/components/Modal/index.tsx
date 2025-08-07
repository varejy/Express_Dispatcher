/* eslint-disable no-restricted-syntax */
import React, {
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { Row } from "uikit";
import styled from "styled-components";
import * as yup from "yup";
import _, { isBoolean, toNumber } from "lodash";
import useKeyBind from "../../../../../../../../hooks/useKeyBind";
import Modal from "../../../../../../../../components/ModalController/Modal";
import ModalHeader from "./components/ModalHeader";
import Footer from "./components/Footer";
import { useCreateForm } from "../../../../../../../../hooks/useCreateForm";
import Content from "./components/Content";
import parseFullName from "../../../../../../../../utils/parseFullName.utils";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../../../redux/store";
import getServices from "../../../../../../../../redux/services/Preferences/Services/getServices";
import getTransports from "../../../../../../../../redux/services/Accounts/Transports/getTransports";
import removeEmptyAttributes from "../../../../../../../../utils/removeEmptyAttributes";
import File from "../../../../../../../../services/File";
import useModelSubscribe from "../../../../../../../../hooks/useModelSubscribe2";
import Role from "../../../../../../../../services/Role";
import { FieldValidation, validateFields } from "../../../../../../../../utils/validateFields";

export interface IOption {
	name: string;
	value: number;
}
export const StyledWordWrapper = styled.div`
	& * {
		white-space: nowrap !important;
	}
`;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export interface ExecutorSchema {
	id?: number;
	login?: string;
	password?: string;
	callSign: string;
	status?: boolean;
	fullName?: string;
	lastOrder?: string | Date;
	createdAt?: string | Date;
	lastSchedule?: string | Date;
	passwordAutoReset?: boolean;
	executorPriorityStatus?: boolean;
	executorPriority?: number;

	avatarFiles: File.Model[];
	otherFiles: File.Model[];
	passportFiles: File.Model[];
	driverLicenseFiles: File.Model[];
	licenseFiles: File.Model[];
	individualProprietorFiles: File.Model[];

	personalInfo: {
		passport: {
			series?: string;
			number?: string;
			issuedAt?: Date;
			issuedBy?: string;
			birthPlace?: string;
			residencePlace?: string;
			birthDay?: Date;
			INN?: string;
		};
		driverLicense: {
			number?: string;
			series?: string;
			category?: string;
			issuedAt?: Date;
			dateRange?: {
				from?: Date;
				to?: Date;
			};
			generalDrivingExperience?: number;
			notes?: string;
		};
		license: {
			notes?: string;
		};
		bankCard: {
			number?: number;
			issuedAt?: Date;
			notes?: string;
		};
		individualProprietor: {
			number?: string;
			series?: string;
			identificationNumber?: string;
			IBAN?: string;
			issuedAt?: Date;
			notes?: string;
		};
	};

	general: {
		name?: string;
		surname?: string;
		fatherName?: string;
		notes?: string;
		balance?: string;
		phone?: string;
		additionalPhones: string[];
		commissionsPlan?: number;
		schedule?: number;
		crew?: number;
		roleIds?: number[];
		responsibleDispatcher?: number;
		carPark?: number;
		companyId: number;
		taxiService: number;
	};
	options: {
		services?: number[];
		ordersAccesses?: number[];
		permissions?: number[];
		availabilityPayments?: number[];
		availabilityPartnersOrders?: number[];
	};
	transport: {
		carIds?: number[];
	};

	settings?: object | null;
	birthday?: Date;
	city?: string;
	country?: string;
	address?: string;
	passport?: string;
	passportDate?: string;
	passportOrder?: string;
	driverLicense?: string;
}

const schema = {
	login: yup.string(),
	password: yup.string(),
	phones: yup.number(),
	emails: yup.array().of(yup.object()),
	settings: yup.object(),
	callSign: yup.string(),
	fullName: yup.string(),
	birthday: yup.date(),
	city: yup.string(),
	country: yup.string(),
	address: yup.string(),
	lastOrder: yup.date(),
	general: yup.object({
		notes: yup.string(),
		balance: yup.string(),
		phone: yup.string(),
		additionalPhones: yup.array().of(yup.string()),
		commissionsPlan: yup.number(),
		schedule: yup.number(),
		crew: yup.number(),
		role: yup.number(),
		responsibleDispatcher: yup.number(),
		carPark: yup.number(),
	}),
	createdAt: yup.date(),
	passport: yup.string(),
	passportDate: yup.string(),
	passportOrder: yup.string(),
	driverLicense: yup.string(),
	notes: yup.string(),
	companyIds: yup.array().of(yup.number()),
	taxiServices: yup.array().of(yup.number()),
	teamLeader: yup.string(),
	passwordAutoReset: yup.boolean(),
	lastSchedule: yup.date(),
	executorPriorityStatus: yup.boolean(),
	executorPriority: yup.string(),
};

// interface FieldValidation {
// 	fieldName: string;
// 	required: boolean;
// 	maxLength?: number;
// 	minLength?: number;
// 	notNull?: boolean;
// }

// function validateFields(
// 	data: Record<string, any>,
// 	validations: FieldValidation[],
// ): boolean | Record<string, boolean> {
// 	const invalidFields: Record<string, boolean> = {};

// 	for (const validation of validations) {
// 		const fieldValue = data[validation.fieldName];

// 		if (
// 			validation.required &&
// 			(fieldValue === undefined ||
// 				fieldValue === null ||
// 				fieldValue === "")
// 		) {
// 			invalidFields[validation.fieldName] = true;
// 		} else if (
// 			validation.maxLength !== undefined &&
// 			fieldValue &&
// 			fieldValue.length > validation.maxLength
// 		) {
// 			invalidFields[validation.fieldName] = true;
// 		} else if (
// 			validation.minLength !== undefined &&
// 			fieldValue &&
// 			fieldValue.length < validation.minLength
// 		) {
// 			invalidFields[validation.fieldName] = true;
// 		}
// 	}

// 	if (Object.keys(invalidFields).length === 0) {
// 		return true; // Все поля прошли проверку
// 	}
// 	return invalidFields; // Возвращаем объект с непрошедшими полями
// }

interface Props {
	onSubmit: (data) => void;
	onClose: () => void;
	value: any;
	type: "subModal" | "modal";
}
const AccountsModal = ({ onSubmit, onClose, value, type }: Props) => {
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const user = useTypedSelector((state) => state.account.user);
	const rolesDate = useModelSubscribe({}, Role);

	const roles = useMemo(
		() =>
			rolesDate.models.filter(
				(item) => item.assignableTo !== "dispatcher",
			),
		[rolesDate.models],
	);

	const defaultEmptySchema = {
		login: "",
		password: "",
		callSign: "",
		status: true,
		fullName: "",
		lastOrder: "",
		createdAt: new Date(),
		lastSchedule: new Date(),
		passwordAutoReset: false,
		executorPriority: "",
		executorPriorityStatus: false,

		avatarFiles: [],
		otherFiles: [],
		passportFiles: [],
		driverLicenseFiles: [],
		licenseFiles: [],
		individualProprietorFiles: [],

		personalInfo: {
			passport: {
				number: "",
				series: "",
				issuedBy: "",
				birthPlace: "",
				issuedAt: new Date(),
				residencePlace: "",
				INN: "",
				birthDay: new Date(
					new Date().getFullYear() - 18,
					new Date().getMonth(),
					new Date().getDate(),
				),
			},
			driverLicense: {
				number: "",
				series: "",
				category: "",
				notes: "",
				issuedAt: new Date(),
				generalDrivingExperience: "",
			},
			license: {
				notes: "",
			},
			bankCard: {
				number: "",
				notes: "",
				issuedAt: new Date(),
			},
			individualProprietor: {
				number: "",
				series: "",
				issuedAt: new Date(),
				identificationNumber: "",
				IBAN: "",
				notes: "",
			},
		},

		general: {
			notes: "",
			phone: "",
			name: "",
			surname: "",
			fatherName: "",
			additionalPhones: [],
			commissionsPlan: 0,
			schedule: 0,
			crew: 0,
			carPark: 0,
			companyId: 0,
			roleIds:
				_.cloneDeep(
					roles.filter((item) => item.default).map((item) => item.id),
				) || [],
			taxiService: 0,
			responsibleDispatcher: user?.id ? +user.id : 0,
		},

		options: {
			services: [],
			ordersAccesses: [],
			permissions: [],
			availabilityPayments: [],
			availabilityPartnersOrders: [],
			paySystem: false,
			clientsPayment: false,
		},

		transport: {
			carIds: [],
		},

		settings: null,
		phones: null,
		emails: [],
		birthday: new Date(),
		city: "",
		country: "",
		address: "",

		passport: "",
		passportDate: "",
		passportOrder: "",
		driverLicense: "",
	};

	const defaultSchema: ExecutorSchema = isBoolean(value)
		? defaultEmptySchema
		: {
				...defaultEmptySchema,
				...value,
				status: value.active,
				avatarFiles: value.avatarFile
					? [value.avatarFile].map(File.fromResponse)
					: [],
				otherFiles: value.otherFiles?.map(File.fromResponse) || [],
				passportFiles:
					value.passportFiles?.map(File.fromResponse) || [],
				driverLicenseFiles:
					value.driverLicenseFiles?.map(File.fromResponse) || [],
				licenseFiles: value.licenseFiles?.map(File.fromResponse) || [],
				individualProprietorFiles:
					value.individualProprietorFiles?.map(File.fromResponse) ||
					[],
				fullName: `${value?.person?.surname || ""} ${
					value?.person?.name || ""
				} ${value?.person?.fatherName || ""}`,
				general: {
					name: value?.person?.name || "",
					surname: value?.person?.surname || "",
					fatherName: value?.person?.fatherName || "",
					roleIds:
						value?.executorToRoles?.map((item) => item?.role?.id) ||
						[],
					notes: value.notes || "",
					phone: value.person?.phones.length
						? value.person?.phones
								.find((item) => item.group === 0)
								?.number.trim()
						: "",
					additionalPhones:
						value.person?.phones?.length >= 2
							? value.person?.phones
									.filter((item) => item.group !== 0)
									.map((item) => item.number.trim())
							: [],
					commissionsPlan: 0,
					schedule: 0,
					crew: 0,
					carPark: 0,
					responsibleDispatcher: value.responsibleDispatcher.id,
					companyId: value.taxiService.company.id,
					taxiService: value.taxiService.id,
				},
				personalInfo: {
					passport: {
						number: value.additionalFields?.passport?.number || "",
						series: value.additionalFields?.passport?.series || "",
						INN: value.additionalFields?.passport?.INN || "",
						issuedBy:
							value.additionalFields?.passport?.issuedBy || "",
						issuedAt:
							value.additionalFields?.passport?.issuedAt ||
							new Date(),
						birthPlace:
							value.additionalFields?.passport?.birthPlace || "",
						residencePlace:
							value.additionalFields?.passport?.residencePlace ||
							"",
						birthDay: value.person?.birthDay,
					},
					driverLicense: {
						number:
							value.additionalFields?.driverLicense?.number || "",
						series:
							value.additionalFields?.driverLicense?.series || "",
						category:
							value.additionalFields?.driverLicense?.category ||
							"",
						notes:
							value.additionalFields?.driverLicense?.notes || "",
						generalDrivingExperience:
							value.additionalFields?.driverLicense
								?.generalDrivingExperience || "",
						issuedAt:
							value.additionalFields?.driverLicense?.issuedAt ||
							"",
					},
					license: {
						notes: value.additionalFields?.license?.notes || "",
					},
					bankCard: {
						number: value.additionalFields?.bankCard?.number || "",
						issuedAt:
							value.additionalFields?.bankCard?.issuedAt || "",
						notes: value.additionalFields?.bankCard?.notes || "",
					},
					individualProprietor: {
						number:
							value.additionalFields?.individualProprietor
								?.number || "",
						series:
							value.additionalFields?.individualProprietor
								?.series || "",
						identificationNumber:
							value.additionalFields?.individualProprietor
								?.identificationNumber || "",
						IBAN:
							value.additionalFields?.individualProprietor
								?.IBAN || "",
						notes:
							value.additionalFields?.individualProprietor
								?.notes || "",
						issuedAt:
							value.additionalFields?.individualProprietor
								?.issuedAt || null,
					},
				},
				options: {
					services: value.executorToServices.map(
						(item) => item.service.id,
					),
					ordersAccesses: [],
					permissions: [],
					availabilityPayments: [],
					availabilityPartnersOrders: [],
					paySystem: false,
					clientsPayment: false,
				},
				transport: {
					carIds: value.executorToCars.length
						? value.executorToCars.map((item) => item.car.id)
						: [],
				},
		  };

	const [validation, setValidation] = useState<{ [key: string]: any }>();

	const useForm = (values: ExecutorSchema | undefined) =>
		useCreateForm<ExecutorSchema>({
			yupObject: schema,
			values,
		});

	const createEmptySchema = useCallback(
		() => ({ ...defaultSchema }),
		[value],
	);
	const form = useForm(_.cloneDeep(createEmptySchema()));
	const dispatch = useTypedDispatch();

	useKeyBind(["Escape"], (e) => {
		onClose();
		e.preventDefault();
		e.stopPropagation();
	});

	useEffect(() => {
		const handleKeyboardEvent = (event) => {
			const isArrows = ["arrowup", "arrowdown"].includes(
				event.key.toLowerCase(),
			);
			if (isArrows) {
				event.stopPropagation();
			}
		};
		document.addEventListener("keydown", handleKeyboardEvent, true);
		return function cleanup() {
			document.removeEventListener("keydown", handleKeyboardEvent, true);
		};
	}, []);

	useEffect(() => {
		if (type !== "subModal") {
			dispatch(getTransports());
			dispatch(getServices());
		}
		// dispatch(getDispatchers());
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const handleSubmit = async () => {
		const values = form.getValues();
		const validations: FieldValidation[] = [
			{ fieldName: "login", required: true },
			{
				fieldName: "password",
				required: true,
			},
			{ fieldName: "taxiServiceId", required: true },
			{ fieldName: "callSign", required: true },
			{ fieldName: "phones", required: true, minLength: 1 },
		];

		const additionalPhones = values.general.additionalPhones
			.map(
				(item) =>
					item && {
						number: item,
						group: 1,
					},
			)
			.filter((i) => i);

		let avatarFileId: number[] = [];
		let passportFileIds: number[] = [];
		let otherFileIds: number[] = [];
		let driverLicenseFiles: number[];
		let licenseFiles: number[];
		let individualProprietorFiles: number[];

		if (typeof values.id === "number") {
			avatarFileId = values.avatarFiles
				.filter((file) => file.id)
				.map((file) => file.id!);

			avatarFileId = avatarFileId.concat(
				(
					await Promise.all(
						values.avatarFiles
							.filter((file) => !file.id)
							.map((file) => file.upload()),
					)
				)
					.filter(Boolean)
					.map((file) => file!.id!),
			);

			passportFileIds = values.passportFiles
				.filter((file) => file.id)
				.map((file) => file.id!);

			passportFileIds = passportFileIds.concat(
				(
					await Promise.all(
						values.passportFiles
							.filter((file) => !file.id)
							.map((file) => file.upload()),
					)
				)
					.filter(Boolean)
					.map((file) => file!.id!),
			);

			otherFileIds = values.otherFiles
				.filter((file) => file.id)
				.map((file) => file.id!);

			otherFileIds = otherFileIds.concat(
				(
					await Promise.all(
						values.otherFiles
							.filter((file) => !file.id)
							.map((file) => file.upload()),
					)
				)
					.filter(Boolean)
					.map((file) => file!.id!),
			);

			driverLicenseFiles = values.driverLicenseFiles
				.filter((file) => file.id)
				.map((file) => file.id!);

			driverLicenseFiles = driverLicenseFiles.concat(
				(
					await Promise.all(
						values.driverLicenseFiles
							.filter((file) => !file.id)
							.map((file) => file.upload()),
					)
				)
					.filter(Boolean)
					.map((file) => file!.id!),
			);

			licenseFiles = values.licenseFiles
				.filter((file) => file.id)
				.map((file) => file.id!);

			licenseFiles = licenseFiles.concat(
				(
					await Promise.all(
						values.licenseFiles
							.filter((file) => !file.id)
							.map((file) => file.upload()),
					)
				)
					.filter(Boolean)
					.map((file) => file!.id!),
			);

			individualProprietorFiles = values.individualProprietorFiles
				.filter((file) => file.id)
				.map((file) => file.id!);

			individualProprietorFiles = individualProprietorFiles.concat(
				(
					await Promise.all(
						values.individualProprietorFiles
							.filter((file) => !file.id)
							.map((file) => file.upload()),
					)
				)
					.filter(Boolean)
					.map((file) => file!.id!),
			);
		} else {
			avatarFileId = (
				await Promise.all(
					values.avatarFiles.map((file) => file.upload()),
				)
			)
				.filter(Boolean)
				.map((file) => file!.id!);

			passportFileIds = (
				await Promise.all(
					values.passportFiles.map((file) => file.upload()),
				)
			)
				.filter(Boolean)
				.map((file) => file!.id!);

			otherFileIds = (
				await Promise.all(
					values.otherFiles.map((file) => file.upload()),
				)
			)
				.filter(Boolean)
				.map((file) => file!.id!);

			driverLicenseFiles = (
				await Promise.all(
					values.driverLicenseFiles.map((file) => file.upload()),
				)
			)
				.filter(Boolean)
				.map((file) => file!.id!);

			licenseFiles = (
				await Promise.all(
					values.licenseFiles.map((file) => file.upload()),
				)
			)
				.filter(Boolean)
				.map((file) => file!.id!);

			individualProprietorFiles = (
				await Promise.all(
					values.individualProprietorFiles.map((file) =>
						file.upload(),
					),
				)
			)
				.filter(Boolean)
				.map((file) => file!.id!);
		}

		const data: { [key: string]: any } = {
			avatarFileId: avatarFileId[0],
			passportFileIds,
			otherFileIds,
			driverLicenseFileIds: driverLicenseFiles,
			licenseFileIds: licenseFiles,
			individualProprietorFileIds: individualProprietorFiles,
			login: values.login,
			password: values.password,
			callSign: values.callSign,
			responsibleDispatcherId: values.general.responsibleDispatcher,
			name: values?.general?.name || "",
			surname: values?.general?.surname || "",
			fatherName: values?.general?.fatherName || "",
			taxiServiceId: values.general.taxiService || null,
			phones: values.general.phone
				? [
						{ number: values.general.phone, group: 0 },
						...additionalPhones,
				  ]
				: [...additionalPhones],
			roleIds: values.general.roleIds,
			serviceIds: values.options.services,
			notes: values.general.notes,
			active: values.status,
			passwordAutoReset: values.passwordAutoReset,
			carIds: values.transport.carIds,
			additionalFields: {
				passport: {
					number: values.personalInfo?.passport?.number || "",
					series: values.personalInfo?.passport?.series || "",
					issuedBy: values.personalInfo?.passport?.issuedBy || "",
					issuedAt:
						values.personalInfo?.passport?.issuedAt || new Date(),
					birthPlace: values.personalInfo?.passport?.birthPlace || "",
					residencePlace:
						values.personalInfo?.passport?.residencePlace || "",
				},
				driverLicense: {
					number: values.personalInfo.driverLicense.number || "",
					series: values.personalInfo.driverLicense.series || "",
					category: values.personalInfo.driverLicense.category || "",
					generalDrivingExperience:
						toNumber(
							values.personalInfo.driverLicense
								.generalDrivingExperience,
						) === 0
							? ""
							: toNumber(
									values.personalInfo.driverLicense
										.generalDrivingExperience,
							  ),
					issuedAt: values.personalInfo.driverLicense.issuedAt || "",
					notes: values.personalInfo.driverLicense.notes || "",
				},
				license: {
					notes: values.personalInfo.license.notes || "",
				},
				bankCard: {
					number: toNumber(values.personalInfo.bankCard.number) || "",
					issuedAt: values.personalInfo.bankCard.issuedAt || "",
					notes: values.personalInfo.bankCard.notes || "",
				},
				individualProprietor: {
					number:
						values.personalInfo.individualProprietor.number || "",
					series:
						values.personalInfo.individualProprietor.series || "",
					identificationNumber:
						values.personalInfo.individualProprietor
							.identificationNumber || "",
					IBAN: values.personalInfo.individualProprietor.IBAN || "",
					issuedAt:
						values.personalInfo.individualProprietor.issuedAt || "",
					notes: values.personalInfo.individualProprietor.notes || "",
				},
			},
		};

		if (values.personalInfo?.passport?.birthDay) {
			data.birthday = values.personalInfo?.passport?.birthDay;
		}

		if (values?.executorPriority) {
			data.executorPriority = values?.executorPriority;
		}

		const isValid = validateFields(
			data,
			isBoolean(value)
				? validations
				: validations.filter((item) => item.fieldName !== "password"),
		);

		console.log(data, "TEST SEND DATA");

		removeEmptyAttributes(data);

		console.log(data, "TEST SEND DATA");
		if (isBoolean(isValid)) {
			onSubmit(data);
		} else {
			// setValidation(isValid);
		}
	};
	useKeyBind(["Enter"], () => handleSubmit());

	return (
		<Modal dimmer>
			<div
				style={{
					height: "100vh",
					width: "100vw",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
				}}
			>
				<div
					style={{
						width: "1200px",
						height: "700px",
						minWidth: "900px",
						minHeight: "500px",
						borderRadius: "10px",
						boxShadow: "0px 0px 10px 2px gray",
					}}
				>
					<ModalHeader
						validation={_.cloneDeep(validation)}
						form={_.cloneDeep(form)}
					/>

					<Row
						style={{
							width: "100%",
							height: "87%",
							display: "flex",
							backgroundColor: "rgb(255,255,255)",
							background:
								"linear-gradient(0deg, rgb(255, 255, 255) 92%, rgb(235, 235, 235) 92%)",
						}}
					>
						<Content
							validation={_.cloneDeep(validation)}
							form={_.cloneDeep(form)}
							roles={_.cloneDeep(roles)}
						/>
					</Row>
					<Footer save={() => handleSubmit()} cancel={onClose} />
				</div>
			</div>
		</Modal>
	);
};

export default AccountsModal;
