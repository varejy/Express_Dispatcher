import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Icon, InputBorders, Row, TextBox, react, theme } from "uikit";

interface Props {}

const SearchBar = react.inputify<Props, string>(({ value, onChange }) => {
	const { t } = useTranslation();
	const ref = useRef<HTMLInputElement>(null);

	return (
		<Row
			justify="stretch"
			align="center"
			style={{
				height: "45px",
				marginInline: "8px",
			}}
		>
			<InputBorders.InputBorders style={{ width: "100%" }}>
				<Row maxedWidth gaps="10px*">
					<Icon
						id="search"
						size={16}
						colors={[theme.colors.disabled_text]}
					/>
					<TextBox.TextBox
						inputRef={ref}
						style={{ fontWeight: 600 }}
						width="100%"
						placeholder={`${t(`search`) ?? "Search"}...`}
						value={value}
						onChange={onChange}
						hasBorders={false}
						hasPaddings={false}
					/>
				</Row>
			</InputBorders.InputBorders>
		</Row>
	);
});

export default SearchBar;
