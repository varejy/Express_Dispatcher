import React from "react";
import styled from "styled-components";
import WidgetMap from "./Map";
import WidgetChat from "./Chat";
import WidgetParking from "./Parking";
import WidgetSoftPhone from "./SoftPhone";
import { OrderTable } from "./Table/Table";
import WidgetPreviewer from "./Previewer";
import ExecutorsWidget from "./Executors";

const StyledWidgetWrapper = styled.div`
	overflow: hidden;
	height: 100%;
`;

const routeWidgetByType = (props) => {
	switch (props.type) {
		case "map":
			return <WidgetMap {...props} />;
		case "table":
			return <OrderTable {...props} />;
		case "chat":
			return <WidgetChat {...props} />;
		case "parking":
			return <WidgetParking {...props} />;
		case "softphone":
			return <WidgetSoftPhone {...props} />;
		case "previewer":
			return <WidgetPreviewer {...props} />;
		case "executors":
			return <ExecutorsWidget {...props} />;
		default:
			return false;
	}
};

function WidgetRouter(props) {
	return (
		<StyledWidgetWrapper>{routeWidgetByType(props)}</StyledWidgetWrapper>
	);
}

export default WidgetRouter;
