import React, { FC, PropsWithChildren } from "react";

import { useTranslation } from "react-i18next";
import styled from "styled-components";
import { Button, Column, Row, TypographyText } from "uikit";
import { SVGgeneral } from "../../../../../../../../../../../../../utils/generalSprite";

const StyledRoot = styled(Column)`
	padding: 11px;
	border: 1px solid #ebebeb;
	border-radius: 4px;

	* {
		font-style: normal;
	}

	.title {
		font-weight: 600;
		font-size: 16px;
		line-height: 19px;
		color: #21333f;
	}

	.subTitle {
		font-weight: 600;
		font-size: 12px;
		line-height: 14px;
		color: #647079;

		.active {
			color: #03a9f4;
		}
	}

	.props {
		font-weight: 400;
		font-size: 12px;
		line-height: 14px;
		color: #21333f;
	}
`;

const StyledField = styled(Column)`
	.title {
		font-weight: 500;
		font-size: 12px;
		line-height: 14px;
		color: #647079;
	}

	.subtitle {
		font-style: normal;
		font-weight: 600;
		font-size: 14px;
		line-height: 17px;
		color: #21333f;
	}
`;

const Dot = () => <SVGgeneral id="dot" />;

interface Props extends PropsWithChildren {
	save?: () => void;
	handleEdit: (data) => void;
	handleDelete: (id) => void;
	car: any;
}

export default function Card({ car: value, handleEdit, handleDelete }: Props) {
	const { t } = useTranslation();

	console.log(value, "TEST IN CARD");

	const data = {
		callSign: value.callSign,
		notes: value.notes,
		color: value.color?.name?.ru,
		carClass: value.carClass?.name?.ru,
		model: value.model.name,
		responsibleDispatcher: value.responsibleDispatcher.id,
		company: value.taxiService.company.name.ru,
		taxiService: value.taxiService.settlement.ru,
		bodyType: value.model.bodyType.name.ru,
		brandTransport: value.model.brand.name,
		carType: value?.baseType?.name?.ru,
		registrationNumber: value.additionalFields?.registrationNumber || "",
		vehicleIdentificationNumber:
			value.additionalFields?.vehicleNumber || "",
		yearOfManufacture: value.additionalFields?.manufactureYear || "",
		numberOfPassengerSeats: value.additionalFields?.seats,

		services: value?.carToServices?.map((item) => item.service.id),
	};

	return (
		<StyledRoot gaps="13px">
			<Row justify="space-between" align="flex-start">
				<Column gaps="5px*">
					<Row gaps="9px" className="subTitle">
						Парк. номер:
						<div className="active">{data.callSign}</div>
					</Row>
					<Row className="title">{`${data.brandTransport} ${
						data.model
					}${
						data.yearOfManufacture
							? ` ${data.yearOfManufacture}`
							: ""
					}${data.color ? ` (${data.color})` : ""}`}</Row>
					<Row className="props" gaps="8px*" align="center">
						{data.carType ? <>{data.carType}</> : <></>}
						{data.bodyType ? (
							<>
								<Dot /> {data.bodyType}
							</>
						) : (
							<></>
						)}
						{data.carClass ? (
							<>
								<Dot /> {data.carClass}
							</>
						) : (
							<></>
						)}
						{data.numberOfPassengerSeats ? (
							<>
								<Dot /> {`${data.numberOfPassengerSeats} места`}
							</>
						) : (
							<></>
						)}
					</Row>
				</Column>
				<Row gaps="12px">
					<Button.Button
						variant="secondary"
						icon={<SVGgeneral id="pencil" size={20} />}
						onClick={() => handleEdit(value)}
					/>
					<Button.Button
						variant="secondary"
						icon={<SVGgeneral id="delete" size={20} />}
						onClick={() => handleDelete(value.id)}
					/>
				</Row>
			</Row>
			<Row wrap="wrap" gaps="24px*">
				<StyledField gaps="2px">
					<div className="title">Госномер:</div>
					<div className="subtitle">СВ 3456 РМ</div>
				</StyledField>
				<StyledField gaps="2px">
					<div className="title">Компания:</div>
					<div className="subtitle">{data.company}</div>
				</StyledField>
				<StyledField gaps="2px">
					<div className="title">Филиал:</div>
					<div className="subtitle">{data.taxiService}</div>
				</StyledField>
				<StyledField gaps="2px">
					<div className="title">Заметки:</div>
					<div className="subtitle">{data.notes}</div>
				</StyledField>
			</Row>
		</StyledRoot>
	);
}
