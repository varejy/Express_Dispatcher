/* eslint-disable no-param-reassign */
/* eslint-disable react/require-default-props */

import React, { FC, useCallback, useEffect } from "react";
import { Column, HR } from "uikit";
import {
	emptySchema,
	IOrderPoint,
	Schema,
	useOrderForm,
} from "../../../../../../redux/constants/OrdersPage/order";
import TopRow from "./components/TopRow";
import PersonalInformation from "./components/PersonalInformation";
import FinancialInformation from "./components/FinancialInformation";
import OrderInformation from "./components/OrderInformation";
import Summary from "./components/Summary";
import Car from "./components/Car";
import PointsTable from "../../../../../../components/PointsTable/PointsTable";
import { Tab } from "./types/Tab";

interface Props {
	disabled?: boolean;
	tab: Tab;
	tableData: IOrderPoint[];

	activePoint: number;
	onChangeActivePoint: (index: number) => void;

	setTabAccept?: () => void;
	onEditPoint?: () => void;
	onRowClick?: (index: number) => void;
	onOpenPointModal?: () => void;
	onFormChange?: (formData: Schema) => void;
}

const OrderForm: FC<Props> = ({
	tab,
	disabled = false,
	onFormChange,
	onEditPoint,
	onOpenPointModal,
	setTabAccept,
	tableData,
	onRowClick,
	activePoint,
	onChangeActivePoint,
}) => {
	const form = useOrderForm(tab.form);

	useEffect(() => {
		const subscription = form.watch((formState) => {
			Object.keys(emptySchema).forEach((k) => {
				if (formState[k] == null) formState[k] = emptySchema[k];
			});
			onFormChange?.(formState as Schema);
		});

		return () => {
			subscription.unsubscribe();
		};
	}, [form, form.watch, onFormChange]);

	const moveDown = useCallback(() => {
		const { points } = form.getValues();
		const swapPoint = (activePoint + 1) % points.length;
		const newPoints: any[] = Array.from(points);

		const temp = newPoints[activePoint];
		newPoints[activePoint] = newPoints[swapPoint];
		newPoints[swapPoint] = temp;

		form.setValue("points", newPoints);
		onChangeActivePoint(swapPoint);
	}, [form, activePoint, onChangeActivePoint]);

	const moveUp = useCallback(() => {
		const { points } = form.getValues();

		let swapPoint = activePoint - 1;
		if (swapPoint < 0) swapPoint += points.length;

		const newPoints = Array.from(points);
		const temp = newPoints[activePoint];
		newPoints[activePoint] = newPoints[swapPoint];
		newPoints[swapPoint] = temp;

		form.setValue("points", newPoints as any[]);
		onChangeActivePoint(swapPoint);
	}, [form, activePoint, onChangeActivePoint]);

	return (
		<Column style={{ position: "relative" }}>
			<TopRow disabled={disabled} tab={tab} form={form} />
			<HR />
			<PersonalInformation
				setTabAccept={() => {
					setTabAccept?.();
				}}
				tab={tab}
				form={form}
				disabled={disabled}
			/>
			<Column style={{ flexGrow: 1 }}>
				<PointsTable
					disabled={disabled}
					whereCalled="orderModal"
					onAddBtnClick={onOpenPointModal}
					onEdit={() => {
						if (
							activePoint !== -1 &&
							form.getValues().points.length
						) {
							onEditPoint?.();
						}
					}}
					onDelete={(index) => {
						const filteredPoints = form
							.getValues()
							.points.filter((_, i) => i !== index);
						form.setValue("points", filteredPoints);
					}}
					data={tableData}
					setData={(newItems) => {
						form.setValue("points", newItems);
					}}
					onRowClick={onRowClick}
					activeRow={activePoint}
					error={!tab.validator.points}
					onUpActivePoint={moveUp}
					onDownActivePoint={moveDown}
				/>
			</Column>
			<HR />
			<OrderInformation disabled={disabled} tab={tab} form={form} />
			<HR />
			<FinancialInformation disabled={disabled} tab={tab} form={form} />
			<HR />
			<Summary disabled={disabled} tab={tab} form={form} />
			<Car disabled={disabled} tab={tab} form={form} />
		</Column>
	);
};

export default OrderForm;
