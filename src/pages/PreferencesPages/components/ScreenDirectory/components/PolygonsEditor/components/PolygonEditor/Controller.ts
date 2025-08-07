import { Map as LeafletMap } from "leaflet";
import { Dispatch, Key } from "react";
import { EditableLabel, Map, react } from "uikit";
import { PolygonList } from "../../type";
import TaxiService from "../../../../../../../../services/TaxiService";
import calculateTriangle from "../../../../../../../../utils/calculateTrinagle";
import Company from "../../../../../../../../services/Company";

interface Context {
	map: LeafletMap | null;
	mapPolygonEditor: Map.PolygonEditor.Controller | null;
	header: EditableLabel.Controller | null;
	value: PolygonList;

	companies: Company.Model[];
	taxiServices: TaxiService.Model[];

	onChange: Dispatch<PolygonList>;
}

export default class Controller extends react.ControllerBase<Context> {
	createPolygon() {
		if (!this.context || !this.context.map) return;

		const center = this.context.map.getCenter();
		const id = Date.now();

		const polygon = {
			id,
			taxiServiceId:
				this.context.taxiServices.length === 1
					? this.context.taxiServices[0].id
					: undefined,
			name: `Полигон #${this.context.value.length + 1}`,
			position: Date.now(),
			vertices: calculateTriangle([center.lat, center.lng], 0.01),
			status: true,
		};

		const newValue: PolygonList = [polygon, ...this.context.value];

		this.context.onChange(newValue);

		this.edit(id);
		this.focusName();
	}

	focusName() {
		this.context?.header?.focus();
	}

	select(id?: Key) {
		this.context?.mapPolygonEditor?.select(id);

		if (id) this.focus(id);
	}

	edit(id?: Key) {
		this.context?.mapPolygonEditor?.edit(id);

		if (id) this.focus(id);
	}

	focus(ids: Key | Key[]) {
		this.context?.mapPolygonEditor?.focus(ids);
	}
}
