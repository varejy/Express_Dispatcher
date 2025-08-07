import React, { useEffect, useRef, useState } from "react";
import { Row } from "uikit";
import styled from "styled-components";
import * as yup from "yup";
import _, { isBoolean } from "lodash";
import useKeyBind from "../../../../../../../../hooks/useKeyBind";
import Modal from "../../../../../../../../components/ModalController/Modal";
import ModalHeader from "./components/ModalHeader";
import Footer from "./components/Footer";
import { useCreateForm } from "../../../../../../../../hooks/useCreateForm";
import Content from "./components/Content";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../../../redux/store";
import getServices from "../../../../../../../../redux/services/Preferences/Services/getServices";
import getColors from "../../../../../../../../redux/services/Preferences/Colors/getColors";
import getCarTypes from "../../../../../../../../redux/services/Preferences/CarType/getCarTypes";
import getCarModels from "../../../../../../../../redux/services/Preferences/CarsModels/getCarModels";
import getBodyTypes from "../../../../../../../../redux/services/Preferences/CarsModels/getBodyTypes";
import getClasses from "../../../../../../../../redux/services/Preferences/CarClass/getClasses";
import getExecutors from "../../../../../../../../redux/services/Accounts/Executors/getExecutors";
import File from "../../../../../../../../services/File";
import getCarBrands from "../../../../../../../../redux/services/Preferences/CarsModels/getCarBrands";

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
interface IInsurance {
	name?: string;
	notes?: string;
	expirationDate?: Date;
}

interface IPersonEmail {
	value: string;
	group?: number;
}

export interface TransportSchema {
	[x: string]: any;
	id?: number;
	login?: string;
	password?: string;
	callSign: string;
	status?: boolean;
	lastOrder?: string | Date;
	createdAt?: string | Date;
	additionalFields?: { [key: string]: any };
	color?: {
		[key: string]: any;
	};

	avatarFileIds: File.Model[];
	otherFiles: File.Model[];
	registrationCertificateFileIds: File.Model[];
	licenseCardFileIds: File.Model[];
	wcInsuranceFileIds: File.Model[];

	general: {
		notes?: string;
		registrationNumber?: string;
		vehicleIdentificationNumber?: string;
		yearOfManufacture?: string;
		numberOfPassengerSeats?: number;
		colorId?: number;
		carClassId?: number;
		modelId?: number;
		responsibleDispatcher?: number;
		companyId: number;
		taxiService: number;
		carType?: number;
		bodyType?: number;
		brandTransport?: number;
		carPark?: number;
	};
	options: {
		services?: number[];
	};

	executors: {
		executorIds?: number[];
	};

	additionalData: {
		registrationCertificate?: string;
		OSPVInsurance?: {
			series?: string;
			number?: string;
			expirationDate?: Date;
		};
		insurance: IInsurance[];
		licenseCard?: string;
		radioStation?: string;
		taximeter?: string;
	};

	phones?: number | null;
	emails?: IPersonEmail[];
	settings?: object | null;
	birthday?: Date;
	city?: string;
	country?: string;
	address?: string;
	passport?: string;
	passportDate?: string;
	passportOrder?: string;
	driverLicense?: string;
	teamLeader?: string;
}
const schema = {
	settings: yup.object(),
	callSign: yup.string(),
	general: yup.object({
		notes: yup.string(),
		balance: yup.string(),
		phone: yup.string(),
		additionalPhones: yup.array().of(yup.string()),
		commissionsPlan: yup.number(),
		schedule: yup.number(),
		crew: yup.number(),
		role: yup.number(),
		responsibleDispatcher: yup.string(),
		carPark: yup.number(),
	}),
	createdAt: yup.date(),
};
interface Props {
	onSubmit: (data) => void;
	onClose: () => void;
	value: any;
	type: "subModal" | "modal";
}

const TransportModal = ({ onSubmit, onClose, value, type }: Props) => {
	const user = useTypedSelector((state) => state.account.user);

	console.log(value, "TEST PROPS VALUES");
	const defaultSchema = isBoolean(value)
		? {
				callSign: "",
				status: true,
				createdAt: new Date(),
				lastSchedule: new Date(),

				avatarFileIds: [],
				otherFiles: [],
				registrationCertificateFileIds: [],
				licenseCardFileIds: [],
				wcInsuranceFileIds: [],

				general: {
					notes: "",
					registrationNumber: "",
					vehicleIdentificationNumber: "",
					yearOfManufacture: "",
					companyId: 0,
					taxiService: 0,
					responsibleDispatcher: user?.id ? +user.id : 0,
				},
				additionalData: {
					insurance: [
						{
							name: "",
							notes: "",
							expirationDate: new Date(),
						},
					],
				},
				options: {
					services: [],
				},

				executors: {
					executorIds: [],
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
		  }
		: {
				...value,
				avatarFileIds: value?.avatarFiles?.map(File.fromResponse) || [],
				otherFiles: value.otherFiles?.map(File.fromResponse) || [],
				registrationCertificateFileIds:
					value.registrationCertificateFiles?.map(
						File.fromResponse,
					) || [],
				licenseCardFileIds:
					value.licenseCardFiles?.map(File.fromResponse) || [],
				wcInsuranceFileIds:
					value.wcInsuranceFiles?.map(File.fromResponse) || [],
				general: {
					notes: value.notes,
					colorId: value.color.id,
					carClassId: value.carClass.id,
					modelId: value.model.id,
					responsibleDispatcher: value.responsibleDispatcher.id,
					companyId: value.taxiService.company.id,
					taxiService: value.taxiService.id,
					bodyType: value.model.bodyType.id,
					brandTransport: value.model?.brand?.id,
					carType: value?.baseType?.id || 1,
					registrationNumber:
						value.additionalFields?.registrationNumber || "",
					vehicleIdentificationNumber:
						value.additionalFields?.vehicleNumber || "",
					yearOfManufacture:
						value.additionalFields?.manufactureYear || "",
					numberOfPassengerSeats: value.additionalFields?.seats,
				},
				options: {
					services: value?.carToServices?.map(
						(item) => item.service.id,
					),
				},
				additionalData: {
					insurance: [
						{
							name: "",
							notes: "",
							expirationDate: new Date(),
						},
					],
				},
				executors: {
					executorIds: value.carToExecutors?.map(
						(item) => item?.executor?.id,
					),
				},
		  };

	// const [validation, setValidation] = useState<{ [key: string]: any }>({});

	const useForm = (values: TransportSchema | undefined) =>
		useCreateForm<TransportSchema>({
			yupObject: schema,
			values,
		});

	function createEmptySchema(): TransportSchema {
		return { ...defaultSchema };
	}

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
		dispatch(getColors());
		dispatch(getCarTypes());
		dispatch(getBodyTypes());
		dispatch(getClasses());
		if (type !== "subModal") {
			dispatch(getServices());
			dispatch(getExecutors());
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const handleSubmit = async () => {
		const values = form.getValues();

		let avatarFileIds: number[];
		let otherFileIds: number[];
		let registrationCertificateFileIds: number[];
		let licenseCardFileIds: number[];
		let wcInsuranceFileIds: number[];

		if (typeof values.id === "number") {
			avatarFileIds = values.avatarFileIds
				.filter((file) => file.id)
				.map((file) => file.id!);

			avatarFileIds = avatarFileIds.concat(
				(
					await Promise.all(
						values.avatarFileIds
							.filter((file) => !file.id)
							.map((file) => file.upload()),
					)
				)
					.filter(Boolean)
					.map((file) => file!.id!),
			);

			registrationCertificateFileIds =
				values.registrationCertificateFileIds
					.filter((file) => file.id)
					.map((file) => file.id!);

			registrationCertificateFileIds =
				registrationCertificateFileIds.concat(
					(
						await Promise.all(
							values.registrationCertificateFileIds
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

			licenseCardFileIds = values.licenseCardFileIds
				.filter((file) => file.id)
				.map((file) => file.id!);

			licenseCardFileIds = licenseCardFileIds.concat(
				(
					await Promise.all(
						values.licenseCardFileIds
							.filter((file) => !file.id)
							.map((file) => file.upload()),
					)
				)
					.filter(Boolean)
					.map((file) => file!.id!),
			);

			wcInsuranceFileIds = values.wcInsuranceFileIds
				.filter((file) => file.id)
				.map((file) => file.id!);

			wcInsuranceFileIds = wcInsuranceFileIds.concat(
				(
					await Promise.all(
						values.wcInsuranceFileIds
							.filter((file) => !file.id)
							.map((file) => file.upload()),
					)
				)
					.filter(Boolean)
					.map((file) => file!.id!),
			);
		} else {
			avatarFileIds = (
				await Promise.all(
					values.avatarFileIds.map((file) => file.upload()),
				)
			)
				.filter(Boolean)
				.map((file) => file!.id!);

			registrationCertificateFileIds = (
				await Promise.all(
					values.registrationCertificateFileIds.map((file) =>
						file.upload(),
					),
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

			licenseCardFileIds = (
				await Promise.all(
					values.licenseCardFileIds.map((file) => file.upload()),
				)
			)
				.filter(Boolean)
				.map((file) => file!.id!);

			wcInsuranceFileIds = (
				await Promise.all(
					values.wcInsuranceFileIds.map((file) => file.upload()),
				)
			)
				.filter(Boolean)
				.map((file) => file!.id!);
		}

		const data = {
			avatarFileIds: avatarFileIds || [],
			otherFileIds: otherFileIds || [],
			registrationCertificateFileIds:
				registrationCertificateFileIds || [],
			licenseCardFileIds: licenseCardFileIds || [],
			wcInsuranceFileIds: wcInsuranceFileIds || [],
			callSign: values.callSign,
			status: values.status,
			notes: values.general.notes,
			taxiServiceId: values.general.taxiService,
			responsibleDispatcherId: values.general.responsibleDispatcher,
			serviceIds: values.options.services,
			colorId: values.general.colorId,
			carClassId: values.general.carClassId,
			modelId: values.general.modelId,
			baseTypeId: values.general.carType,
			settings: null,
			executorIds: values.executors.executorIds,
			additionalFields: {
				registrationNumber: values.general.registrationNumber || "",
				vehicleNumber: values.general.vehicleIdentificationNumber || "",
				manufactureYear: values.general.yearOfManufacture || "",
				seats: values.general.numberOfPassengerSeats || 3,
			},
		};

		console.log(data, "TEST DATA");
		onSubmit(data);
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
						validation={_.cloneDeep({})}
						form={_.cloneDeep(form)}
					/>

					<Row
						style={{
							width: "100%",
							height: "87%",
							backgroundColor: "rgb(255,255,255)",
							background:
								"linear-gradient(0deg, rgb(255, 255, 255) 92%, rgb(235, 235, 235) 92%)",
						}}
					>
						<Content
							validation={_.cloneDeep({})}
							form={_.cloneDeep(form)}
						/>
					</Row>
					<Footer save={() => handleSubmit()} cancel={onClose} />
				</div>
			</div>
		</Modal>
	);
};

export default TransportModal;
