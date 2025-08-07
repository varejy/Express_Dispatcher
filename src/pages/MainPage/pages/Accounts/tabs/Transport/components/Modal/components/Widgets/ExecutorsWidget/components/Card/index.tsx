import React, { FC, PropsWithChildren, useCallback } from "react";

import styled from "styled-components";
import { Button, Column, Row } from "uikit";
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

interface Props extends PropsWithChildren {
	save?: () => void;
	handleDelete: (id) => void;
	handleEdit: (card) => void;
	car: any;
}

export default function Card({ car: value, handleEdit, handleDelete }: Props) {
	const prepareName = useCallback((data) => {
		const { name = "", surname = "", fatherName = "" } = data || {};

		const string = `${name || ""} ${surname || ""} ${fatherName || ""}`;
		return string.trim();
	}, []);

	console.log(value, "TEST ");

	const data = {
		callSign: value.callSign,
		title: prepareName(value.person),

		responsibleDispatcher: value.responsibleDispatcher.id,
		company: value.taxiService.company.name.ru,
		taxiService: value.taxiService.settlement.ru,
		services: value?.carToServices?.map((item) => item.service.id),
	};

	return (
		<StyledRoot gaps="13px">
			<Row justify="space-between" align="flex-start">
				<Column gaps="5px*">
					<Row gaps="9px" className="subTitle">
						Позывной:
						<div className="active">{data.callSign}</div>
					</Row>
					<Row className="title">{data.title}</Row>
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
					<div className="title">Компания:</div>
					<div className="subtitle">{data.company}</div>
				</StyledField>
				<StyledField gaps="2px">
					<div className="title">Филиал:</div>
					<div className="subtitle">{data.taxiService}</div>
				</StyledField>
			</Row>
		</StyledRoot>
	);
}
