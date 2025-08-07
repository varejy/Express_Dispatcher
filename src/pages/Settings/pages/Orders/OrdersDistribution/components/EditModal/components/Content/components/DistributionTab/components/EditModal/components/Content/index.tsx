import React, { useState } from "react";
import { CheckBox, Column, Flex, TextBox } from "uikit";
import useModelSubscribe from "../../../../../../../../../../../../../../../hooks/useModelSubscribe";
import Sector from "../../../../../../../../../../../../../../../services/Sector";
import StoreList from "../../../../../../../../../../../../../../../types/StoreList";
import TabRoot from "./components/TabRoot";
import LabeledField from "../../../../../../../../../../../../../../../components/LabeledField";
import FieldsContainer from "../../../../../../../../../../../../../../../components/FieldsContainer";
import Language from "../../../../../../../../../../../../../../../services/Language";
import { columns, defaultColumnsId } from "./constants";
import ThirdModal from "./components/ThirdModal";
import TabContent from "./components/TabContent";
import Header from "../../../../../../../../../../../components/Header";

const Content = ({ language }: ContentTypes.PropsBase) => {
	const initialSectorsData = useModelSubscribe({}, Sector);

	const renderSectors = (
		sectorsData1: StoreList<Sector.Model> | undefined,
	) => {
		const sectors = sectorsData1?.cache;
		return sectors?.length ? (
			sectors.map((sector) => (
				<CheckBox key={sector.id} label={sector.name.ru} />
			))
		) : (
			<div style={{ padding: "30px", opacity: ".7" }}>
				Сектора отсутствуют...
			</div>
		);
	};

	const [showEditModal, setShowEditModal] = useState<boolean>(false);
	const onAdd = () => {
		setShowEditModal(true);
	};

	const onClose = () => {
		setShowEditModal(false);
	};

	return (
		<>
			<TabRoot
				hasPaddings
				visible={true}
				style={{ marginBottom: "10px" }}
			>
				<Column sizes="auto! auto" gaps="35px*" maxedWidth maxedHeight>
					<LabeledField label="Название">
						<TextBox.TextBox placeholder="Название" />
					</LabeledField>
					<FieldsContainer label="Сектора">
						<Flex
							gaps="10px*"
							align="flex-start"
							style={{ maxHeight: "132px", overflow: "auto" }}
						>
							{renderSectors(initialSectorsData)}
						</Flex>
					</FieldsContainer>
				</Column>
			</TabRoot>
			<Column sizes="auto! 210px" gaps="10px" maxedWidth maxedHeight>
				<Header
					onAdd={onAdd}
					onCopy={() => {}}
					onDelete={() => {}}
					onEdit={() => {}}
					onSearch={() => {}}
					search={false}
				/>
				<TabContent
					columns={columns}
					defaultColumnsId={defaultColumnsId}
					selected={[]}
					data={[]}
				/>
				{showEditModal && (
					<ThirdModal
						value={{
							headerTitle: "Правило распределения",
							createdAt: new Date().toLocaleDateString(),
						}}
						onCancel={onClose}
					/>
				)}
			</Column>
		</>
	);
};

declare namespace ContentTypes {
	interface PropsBase {
		language: Language;
	}
}

export default Content;
