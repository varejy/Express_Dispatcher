import React, { useState } from "react";
import { Button, Icon, Float, react } from "uikit";
import Popover from "./components/Popover";

declare namespace Filter {
	type Value = Popover.Value;

	interface PropsBase {}
}

const Filter = react.inputify<Filter.PropsBase, Filter.Value>(
	({ value, onChange }) => {
		const [open, setOpen] = useState(false);

		return (
			<>
				<Float.Tracker id="filters">
					<Button.Button
						variant="secondary"
						icon={<Icon id="filters" size={20} />}
						onClick={() => setOpen(true)}
					/>
				</Float.Tracker>

				<Popover
					value={value}
					onChange={onChange}
					open={open}
					onClose={() => setOpen(false)}
				/>
			</>
		);
	},
);

export default Filter;
