import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import React from "react";

export default function NearestObjectTips(props) {
	return (
		<FormControl fullWidth>
			<InputLabel id="demo-simple-select-label">Object</InputLabel>
			<Select
				labelId="demo-simple-select-label"
				id="demo-simple-select"
				value={1}
				label="Age"
				// onChange={}
			>
				<MenuItem value={10}>Шевченко ул. 23</MenuItem>
				<MenuItem value={20}>Киев (Киевская область)</MenuItem>
				<MenuItem value={30}>Киевская область</MenuItem>
				<MenuItem value={40}>Украина</MenuItem>
			</Select>
		</FormControl>
	);
}
