import React, { Dispatch, forwardRef } from "react";
import Title from "./components/Title";
import Root from "./components/Root";
import Form from "./components/Form";
import Language from "../../../../../../../../../../services/Language";

const Content = forwardRef<Content.Controller, Content.Props>(
	({ value, language, onChange }, ref) => (
		<Root gaps="24px">
			<Title>
				{value.id ? "Редактировать" : "Добавить"} ценовую зону
			</Title>
			<Form
				ref={ref}
				value={value}
				language={language}
				onChange={onChange}
			/>
		</Root>
	),
);

declare namespace Content {
	interface Value extends Form.Value {
		id?: number;
	}

	interface Props {
		value: Value;

		language: Language;

		onChange: Dispatch<Value>;
	}

	type Controller = Form.Controller;
}

export default Content;
