/* eslint-disable @typescript-eslint/no-non-null-assertion */
/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

import React, {
	Dispatch,
	RefAttributes,
	memo,
	useCallback,
	useMemo,
	useState,
} from "react";
import { CheckBoxWithContent, Column, react } from "uikit";
import { isEqual, isUndefined, noop } from "lodash";
import InternalController from "./Controller";
import Language from "../../../../../../../../../../../../services/Language";
import TabRoot from "../TabRoot";
import useObjectEditor from "../../../../../../../../../../../../hooks/useObjectEditor";
import ModelTable from "./components/ModelTable";
import EditModal from "./components/EditModal";
import DeleteModal from "../../../../../../../../../../../../components/DeleteModal";
import getTimezoneOffset from "../../../../../../../../../../../../utils/getTimezoneOffset";
import mod from "../../../../../../../../../../../../utils/mod";
import Paddings from "./components/Paddings";
import Schedule from "../../../../../../../../../../../../services/Schedule";

const dayDuration = 24 * 60 * 60 * 1e3;

const SchedulesTab = memo(
	react.withController<SchedulesTab.PropsBase, SchedulesTab.Controller>(
		({ value, visible, disabled, language, onChange }) => {
			const valueEditor = useObjectEditor(value, onChange);

			const schedulesEditor = valueEditor.usePropertyEditor("schedules");

			const [selected, setSelected] = useState<number[]>([]);
			const [sort, setSort] = useState<ModelTable.Sort>({});

			const [showDeleteModal, setShowDeleteModal] = useState(false);
			const [editingItem, setEditingItem] =
				useState<EditModal.Value | null>(null);

			const isSchedulesEnabledValue =
				valueEditor.useGetter("isSchedulesEnabled");

			const isSchedulesEnabledOnChange =
				valueEditor.useSetter("isSchedulesEnabled");

			const tableCanAdd = useMemo(
				() => isSchedulesEnabledValue,
				[isSchedulesEnabledValue],
			);

			const tableCanEdit = useMemo(
				() => isSchedulesEnabledValue && selected.length === 1,
				[isSchedulesEnabledValue, selected.length],
			);

			const tableCanDelete = useMemo(
				() => isSchedulesEnabledValue && selected.length !== 0,
				[isSchedulesEnabledValue, selected.length],
			);

			const tableOnAdd = useCallback(() => {
				setEditingItem({
					startTime: mod(getTimezoneOffset(), 0, dayDuration),
					endTime: mod(
						dayDuration - 1 + getTimezoneOffset(),
						0,
						dayDuration,
					),

					monday: false,
					tuesday: false,
					wednesday: false,
					thursday: false,
					friday: false,
					saturday: false,
					sunday: false,
				});
			}, []);

			const tableOnEdit = useCallback(
				(item?: SchedulesTab.Item) => {
					if (isUndefined(item))
						item = schedulesEditor.get(selected[0]);

					setEditingItem({
						id: item.id,

						startTime: item.startTime,
						endTime: item.endTime,

						monday: item.monday,
						tuesday: item.tuesday,
						wednesday: item.wednesday,
						thursday: item.thursday,
						friday: item.friday,
						saturday: item.saturday,
						sunday: item.sunday,
					});
				},
				[schedulesEditor, selected],
			);

			const tableOnDelete = useCallback(() => {
				setShowDeleteModal(true);
			}, []);

			const editModalOnCancel = useCallback(() => {
				setEditingItem(null);
			}, []);

			const editModalOnSave = useCallback(
				async (newItem: EditModal.Value) => {
					console.log(newItem);

					setEditingItem(null);

					if (isEqual(editingItem, newItem)) return;

					const processedItem: SchedulesTab.Item = {
						id: newItem.id ?? Date.now(),

						startTime: newItem.startTime,
						endTime: newItem.endTime,

						monday: newItem.monday,
						tuesday: newItem.tuesday,
						wednesday: newItem.wednesday,
						thursday: newItem.thursday,
						friday: newItem.friday,
						saturday: newItem.saturday,
						sunday: newItem.sunday,
					};

					if (isUndefined(newItem.id))
						schedulesEditor.push(processedItem);
					else
						schedulesEditor.set(
							schedulesEditor.value.findIndex(
								(item) => item.id === newItem.id,
							),
							processedItem,
						);
				},
				[editingItem, schedulesEditor],
			);

			const deleteModalOnCancel = useCallback(() => {
				setShowDeleteModal(false);
			}, []);

			const deleteModalOnConfirm = useCallback(async () => {
				setShowDeleteModal(false);

				schedulesEditor.removeByValues(
					selected.map((index) => schedulesEditor.get(index)),
				);

				setSelected([]);
			}, [schedulesEditor, selected]);

			return (
				<>
					<TabRoot hasPaddings={false} visible={visible}>
						<Column sizes="1fr" maxedWidth maxedHeight>
							<Paddings>
								<CheckBoxWithContent
									value={isSchedulesEnabledValue}
									disabled={disabled}
									gap="18px"
									onChange={isSchedulesEnabledOnChange}
								>
									Привязка смены к времени суток и дням недели
								</CheckBoxWithContent>
							</Paddings>
							<ModelTable
								selected={selected}
								sort={sort}
								enabled={isSchedulesEnabledValue && !disabled}
								loading={false}
								data={schedulesEditor.value}
								language={language}
								onChangeSelected={setSelected}
								onChangeSort={setSort}
								onLoadMore={noop}
								canAdd={tableCanAdd}
								canEdit={tableCanEdit}
								canDelete={tableCanDelete}
								onAdd={tableOnAdd}
								onEdit={tableOnEdit}
								onDelete={tableOnDelete}
							/>
						</Column>
					</TabRoot>
					{editingItem && (
						<EditModal
							value={editingItem}
							onCancel={editModalOnCancel}
							onSave={editModalOnSave}
						/>
					)}
					{showDeleteModal && (
						<DeleteModal
							onCancel={deleteModalOnCancel}
							onConfirm={deleteModalOnConfirm}
						/>
					)}
				</>
			);
		},
		InternalController,
	),
);

declare namespace SchedulesTab {
	type Ref = InternalController | null;

	type Controller = InternalController;

	type Day = Schedule.Model.Day;

	interface Item extends Record<Day, boolean> {
		id: number;

		startTime: number;
		endTime: number;
	}

	interface Value {
		isSchedulesEnabled: boolean;
		schedules: Item[];
	}

	interface PropsBase {
		value: Value;

		disabled: boolean;
		visible: boolean;
		language: Language;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default SchedulesTab;
