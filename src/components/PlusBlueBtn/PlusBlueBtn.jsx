import { IconButton } from "@mui/material";
import React from "react";
import { theme } from "uikit";
import { SVGgeneral } from "../../utils/generalSprite";
import styles from "./PlusBlueBtn.module.css";

function PlusBlueBtn(props) {
	return (
		<IconButton
			className={styles.blueButton}
			type="submit"
			aria-label="edit"
			{...props}
		>
			<SVGgeneral
				id="plus"
				title={props.title ? props.title : ""}
				style={{ fill: theme.colors.white }}
			/>
		</IconButton>
	);
}

export default PlusBlueBtn;
