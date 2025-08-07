import React, { Dispatch, forwardRef, useMemo } from "react";

import styled from "styled-components";
import {
	theme,
	Row,
	EditableLabel,
	Select as SelectBase,
	useInternal,
} from "uikit";
import { SVGgeneral } from "../../../../../../../../../../utils/generalSprite";
import TaxiService from "../../../../../../../../../../services/TaxiService";
import Company from "../../../../../../../../../../services/Company";

interface RootProps extends Row.Props {
	hidden: boolean;
}

const Root = styled(Row)<RootProps>`
	${({ hidden }) => (hidden ? `display: none;` : "")}

	padding: 12px 16px;

	background: ${theme.colors.white};

	box-shadow: 0px 1px 0px rgba(0, 0, 0, 0.1);
`;

const ButtonContainer = styled(Row)`
	cursor: pointer;
`;

const DeleteButtonText = styled.div`
	font-family: "Lato";
	font-style: normal;
	font-weight: 600;
	font-size: 14px;
	line-height: 20px;

	color: ${theme.colors.secondary};
`;

interface NameEditableLabelProps extends EditableLabel.Props {
	hidden: boolean;
}

const NameEditableLabel = styled(
	EditableLabel.EditableLabel,
)<NameEditableLabelProps>`
	${({ hidden }) =>
		hidden
			? `
				visibility: hidden;
				pointer-events: none;
			`
			: ""}
`;

const Select = styled(SelectBase)<Select.Props>`
	${({ hidden }) =>
		hidden
			? `
				visibility: hidden;
				pointer-events: none;
			`
			: ""}
`;

declare namespace Select {
	interface Props {
		hidden: boolean;
	}
}

export interface Props {
	name?: string;
	taxiServiceId?: number;
	hidden: boolean;

	companies: Company.Model[];
	taxiServices: TaxiService.Model[];

	onDelete: () => void;

	onChangeName: Dispatch<string>;
	onChangeTaxiServiceId: Dispatch<number>;
}

export const Header = forwardRef<EditableLabel.Controller, Props>(
	(
		{
			name,
			taxiServiceId,
			hidden,

			companies,
			taxiServices,

			onDelete,

			onChangeName,
			onChangeTaxiServiceId,
		},
		ref,
	) => {
		const [companyId, setCompanyId] = useInternal(
			taxiServices.find((taxiService) => taxiService.id === taxiServiceId)
				?.company.id,
		);

		const notEditable = useMemo(() => typeof name === "undefined", [name]);

		const companyOptions = useMemo(
			() =>
				companies.map((company) => ({
					key: company.id,
					label: company.name.en,
					value: company.id,
				})),
			[companies],
		);

		const taxiServiceOptions = useMemo(
			() =>
				companyId
					? taxiServices
							.filter(
								(taxiService) =>
									taxiService.company.id === companyId,
							)
							.map((taxiService) => ({
								key: taxiService.id,
								label: taxiService.settlement.en,
								value: taxiService.id,
							}))
					: taxiServices.map((taxiService) => ({
							key: taxiService.id,
							label: taxiService.settlement.en,
							value: taxiService.id,
					  })),
			[taxiServices, companyId],
		);

		return (
			<Root
				hidden={hidden}
				sizes="1fr 200px 200px auto!"
				gaps="10px*"
				align="center"
				justify="space-between"
			>
				<NameEditableLabel
					ref={ref}
					hidden={notEditable}
					value={name}
					onChange={onChangeName}
				/>

				<Select
					placeholder="Компания"
					hidden={notEditable}
					options={companyOptions}
					disabled={companyOptions.length === 1}
					value={companyId}
					onSelect={(option) => setCompanyId(option.value as number)}
				/>
				<Select
					placeholder="Филиал"
					hidden={notEditable}
					options={taxiServiceOptions}
					disabled={taxiServices.length === 1}
					value={taxiServiceId}
					onSelect={(option) =>
						onChangeTaxiServiceId(option.value as number)
					}
				/>

				<ButtonContainer gaps="8px" align="center" onClick={onDelete}>
					<SVGgeneral
						id="imgdelete"
						width={16}
						height={16}
						fill="none"
						stroke={theme.colors.secondary}
					/>
					<DeleteButtonText>Удалить</DeleteButtonText>
				</ButtonContainer>
			</Root>
		);
	},
);
