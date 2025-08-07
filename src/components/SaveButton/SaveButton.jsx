import React from "react";
import classNames from "classnames";
import { IconButton } from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import styles from "./SaveButton.module.css";

export default function SaveButton(props) {
	return (
		<div {...props}>
			<IconButton
				disabled={props.disabled}
				className={styles.saveButton}
				type="submit"
				aria-label="save"
			>
				<SaveIcon />
			</IconButton>
		</div>
	);
}
