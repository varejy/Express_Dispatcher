/* eslint-disable import/no-unresolved */

import React from "react";
import { Button, CheckBoxWithContent, react, Row } from "uikit";
import { InputifiedComponentProps } from "uikit/dist/utils/react";
import Root from "./components/Root";

const ObjectGroupFooter = react.inputify<
	ObjectGroupFooter.PropsBase,
	ObjectGroupFooter.Value
>(({ value, onChange, onCancel, onSave }) => (
	<Root align="center" justify="space-between" gaps="10px">
		<Row gaps="24px*">
			<CheckBoxWithContent
				gap="10px"
				value={value?.active}
				onChange={(active) => value && onChange({ ...value, active })}
			>
				Активный
			</CheckBoxWithContent>
			<CheckBoxWithContent
				gap="10px"
				value={value?.visible}
				onChange={(visible) => value && onChange({ ...value, visible })}
			>
				Отображать в клиентском приложении
			</CheckBoxWithContent>
			<CheckBoxWithContent
				gap="10px"
				value={value?.type === "street"}
				onChange={(type) =>
					value &&
					onChange({ ...value, type: type ? "street" : "object" })
				}
			>
				Отображать как улицу
			</CheckBoxWithContent>
		</Row>
		<Row sizes="120px*" gaps="16px">
			<Button.Button
				variant="secondary"
				text="Отменить"
				onClick={onCancel}
			/>
			<Button.Button
				variant="primary"
				text="Сохранить"
				onClick={onSave}
			/>
		</Row>
	</Root>
));

declare namespace ObjectGroupFooter {
	interface Value {
		active?: boolean;
		visible?: boolean;
		type?: "object" | "street";
	}

	export interface PropsBase {
		onCancel: () => void;
		onSave: () => void;
	}

	type Props = PropsBase & InputifiedComponentProps<Value>;
}

export default ObjectGroupFooter;
