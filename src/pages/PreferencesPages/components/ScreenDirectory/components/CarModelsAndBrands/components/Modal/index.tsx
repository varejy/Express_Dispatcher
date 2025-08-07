import React, { FC, useMemo, useState } from "react";
import styled from "styled-components";
import {
	Column,
	Option,
	Row,
	Select,
	TextBox,
	theme,
	TypographyHeader,
} from "uikit";
import Modal from "../../../../../../../../components/ModalController/Modal";
import { useTypedSelector } from "../../../../../../../../redux/store";
import Footer from "./components/Footer";
import CarModel from "../../../../../../../../services/CarModel";
import CarBodyType from "../../../../../../../../services/CarBodyType";

const Root = styled(Column)`
	width: 730px;
	z-index: 99999;
	background: ${theme.colors.white};
	box-shadow: 0px 3px 14px rgba(0, 0, 0, 0.2);
	border-radius: 5px;
`;

const Content = styled(Column)`
	padding: 16px 20px 50px;
`;

const Fields = styled.div`
	padding: 24px 0;
	display: flex;
	flex-direction: column;
	gap: 24px;
	z-index: 99999;
`;

const StyledLabel = styled.div`
	font-weight: 500;
	font-size: 12px;
	line-height: 14px;
	color: #21333f;
`;

const TitledTextBox = ({ title, value, placeholder, onChange, error }) => (
	<Column gaps="8px" style={{ width: "100%" }}>
		<StyledLabel>{title}</StyledLabel>
		<TextBox.TextBox
			error={error}
			value={value}
			onChange={onChange}
			placeholder={placeholder}
		/>
	</Column>
);

const TitledSelect = ({ title, value, onChange, options }) => (
	<Column gaps="8px" style={{ width: "100%" }}>
		<StyledLabel>{title}</StyledLabel>
		<Select
			value={value}
			options={options}
			onSelect={(option) => {
				onChange(option?.value);
			}}
		/>
	</Column>
);

interface Props {
	car?: CarModel.Model;
	onSave: (value: Partial<CarModel.Model>) => void;
	onCancel: () => void;
}

const CarModal: FC<Props> = ({ car, onSave, onCancel }) => {
	const [internal, setInternal] = useState<Partial<CarModel.Model>>(
		car || {},
	);

	const language = useTypedSelector((state) => state.language.current);
	const { bodyTypes } = useTypedSelector(
		(state) => state.preferencesReducer.carsModelsReducer,
	);

	const wrappedOptions = useMemo<Option<CarBodyType.Model["id"]>[]>(
		() =>
			bodyTypes.map((bodyType) => ({
				key: bodyType.id,
				label: bodyType.name[language],
				value: bodyType.id,
			})),
		[bodyTypes, language],
	);

	const [errors, setErrors] = useState({
		name: false,
		manufacturer: false,
	});

	return (
		<Modal dimmer>
			<Root sizes="auto 1fr auto">
				<Content>
					<TypographyHeader.Header variant="h3">
						Добавить авто
					</TypographyHeader.Header>
					<Fields>
						<Row gaps="22px" justify={"space-between"}>
							<TitledTextBox
								error={errors.manufacturer}
								title="Марка"
								value={internal?.brand?.name || ""}
								placeholder={"Введите марку авто"}
								onChange={(brandName) =>
									setInternal({
										...internal,
										brand: internal.brand && {
											...internal.brand,
											name: brandName,
										},
									})
								}
							/>
							<TitledTextBox
								error={errors.name}
								title="Модель"
								value={internal?.name || ""}
								placeholder={"Введите модель авто"}
								onChange={(name) =>
									setInternal({ ...internal, name })
								}
							/>
						</Row>
						<Row gaps="22px" justify={"space-between"}>
							<TitledSelect
								title="Тип кузова"
								value={
									internal?.bodyType
										? internal.bodyType.id
										: 1
								}
								options={wrappedOptions}
								onChange={(bodyType) =>
									setInternal({ ...internal, bodyType })
								}
							/>
						</Row>
					</Fields>
				</Content>
				<Footer
					value={internal?.active ?? true}
					onChange={(active) => setInternal({ ...internal, active })}
					onCancel={onCancel}
					onSave={() => {
						const nameFieldError = !internal?.name;
						const manufacturerError = !internal?.brand;

						setErrors({
							...errors,
							name: nameFieldError,
							manufacturer: manufacturerError,
						});

						if (!nameFieldError && !manufacturerError)
							onSave(internal);
					}}
				/>
			</Root>
		</Modal>
	);
};

export default CarModal;
