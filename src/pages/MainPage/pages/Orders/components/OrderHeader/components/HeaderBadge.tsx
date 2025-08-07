/* eslint-disable react/require-default-props */
/* eslint-disable import/prefer-default-export */

import React, { FC } from "react";
import styled from "styled-components";

import { Budge } from "uikit";

import { useTranslation } from "react-i18next";
import { files } from "../../../style/OrderSVG";
import { Button } from "../../../../../../../components/OrderButton/OrderButton";
import { SVGgeneral } from "../../../../../../../utils/generalSprite";

const StyledBadge = styled.div`
	display: flex;
	gap: 4px;
	flex-direction: row;
	flex-wrap: nowrap;
	justify-content: space-evenly;
	align-items: center;
	align-content: stretch;
`;

const StyledHeaderBadge = styled.div`
	display: flex;
	flex-direction: row;
	flex-wrap: wrap;
	align-items: center;
	row-gap: 4px;
	column-gap: 24px;
`;

interface Props {
	canCloseOrder?: boolean;
	setCloseOrderModalVisible: () => void;
	setCopyOrderModalVisible: () => void;
	setAssignOrderModalVisible: () => void;
	onOpenEditOrderModal: () => void;
	toggleModalStatus: () => void;
}

export const HeaderBadge: FC<Props> = ({
	canCloseOrder = true,
	setCloseOrderModalVisible,
	setAssignOrderModalVisible,
	onOpenEditOrderModal,
	toggleModalStatus,
	setCopyOrderModalVisible,
}) => {
	const { t } = useTranslation();
	return (
		<StyledHeaderBadge>
			<StyledBadge>
				<div
					className="button"
					title={`${t([
						"order_page.header.open_modal",
						"Создать заказ",
					])} (F5)`}
				>
					<Button type="primary" icon onClick={toggleModalStatus}>
						<SVGgeneral
							id="plus"
							style={{
								fill: "#fff",
							}}
						/>
					</Button>
				</div>
				<Budge.Budge
					circle={false}
					icon={files}
					onClick={onOpenEditOrderModal}
					title={`${t([
						"order_page.header.edit_modal",
						"Редактировать заказ",
					])} (F9)`}
					id="edit"
				/>
				<Budge.Budge
					circle={false}
					icon={files}
					disabled={!canCloseOrder}
					onClick={setCloseOrderModalVisible}
					title={`${t([
						"order_page.header.close_modal",
						"Закрыть заказ",
					])} (DELETE)`}
					id="delete"
				/>
				<Budge.Budge
					circle={false}
					icon={files}
					onClick={setCopyOrderModalVisible}
					title={`${t([
						"order_page.header.copy_modal",
						"Копировать заказ",
					])} (F6)`}
					id="documents"
				/>
				<Budge.Budge circle={false} icon={files} id="return" />
			</StyledBadge>
			<StyledBadge>
				<Budge.Budge
					circle={false}
					icon={files}
					title={`${t([
						"order_page.header.assign_order",
						"Предварительное назначение заказа",
					])}`}
					onClick={setAssignOrderModalVisible}
					id="taxi_driver"
				/>
				<Budge.Budge circle={false} icon={files} id="document" />
				<Budge.Budge circle={false} icon={files} id="cancel_edit" />
				<Budge.Budge circle={false} icon={files} id="financial" />
				<Budge.Budge circle={false} icon={files} id="bill" />
				<Budge.Budge circle={false} icon={files} id="calculator" />
				<Budge.Budge circle={false} icon={files} id="taxi_driver2" />
				<Budge.Budge circle={false} icon={files} id="phone_locked" />
			</StyledBadge>
			<StyledBadge>
				<Budge.Budge circle={false} icon={files} id="setting_phone" />
				<Budge.Budge circle={false} icon={files} id="locked_phone" />
				<Budge.Budge circle={false} icon={files} id="locked_phone2" />
				<Budge.Budge circle={false} icon={files} id="locked_phone3" />
				<Budge.Budge circle={false} icon={files} id="locked_phone4" />
				<Budge.Budge circle={false} icon={files} id="sms" />
				<Budge.Budge circle={false} icon={files} id="taxi_driver3" />
				<Budge.Budge circle={false} icon={files} id="notepad" />
			</StyledBadge>
			<StyledBadge>
				<Budge.Budge circle={false} icon={files} id="taxi_driver4" />
				<Budge.Budge circle={false} icon={files} id="checking" />
				<Budge.Budge circle={false} icon={files} id="processing" />
				<Budge.Budge circle={false} icon={files} id="taxi_driver5" />
				<Budge.Budge circle={false} icon={files} id="taxi_driver6" />
				<Budge.Budge circle={false} icon={files} id="supporting" />
				<Budge.Budge circle={false} icon={files} id="taxi_driver7" />
				<Budge.Budge circle={false} icon={files} id="taxi_driver8" />
				<Budge.Budge circle={false} icon={files} id="taxi_driver9" />
				<Budge.Budge circle={false} icon={files} id="taxi_driver10" />
				<Budge.Budge circle={false} icon={files} id="update" />
			</StyledBadge>
		</StyledHeaderBadge>
	);
};
