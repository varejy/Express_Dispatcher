/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-param-reassign */
/* eslint-disable no-shadow */

import React, { Dispatch, RefAttributes, memo, useCallback } from "react";
import { Column, Row, react } from "uikit";
import FieldsContainer from "../../../../../../../../../../../../components/FieldsContainer";
import useObjectEditor from "../../../../../../../../../../../../hooks/useObjectEditor";
import InternalController from "./Controller";
import IPAddresses from "./components/IPAddresses";
import TabRoot from "../TabRoot";

const AccessTab = memo(
	react.withController<AccessTab.PropsBase, AccessTab.Controller>(
		({ value, disabled, visible, currentIP, onChange }) => {
			const valueEditor = useObjectEditor(value, onChange);

			const allowedIpAddressesOnChange = useCallback(
				(allowedIpAddresses: string[]) =>
					valueEditor.set("allowedIpAddresses", allowedIpAddresses),
				[valueEditor],
			);

			return (
				<TabRoot hasPaddings visible={visible}>
					<Column gaps="19px*" sizes="auto!" maxedWidth maxedHeight>
						<FieldsContainer label="Описание">
							<Row
								align="center"
								justify="space-between"
								gaps="10px"
							>
								<div>
									IP-адреса определяются в формате
									&quot;X.X.X.X&quot; где X - число или
									&apos;*&apos;. Символ &apos;*&apos; означает
									любое число.
								</div>
								<div>
									Текущий IP-адрес:&nbsp;
									<b>{currentIP}</b>
								</div>
							</Row>
						</FieldsContainer>
						<FieldsContainer label="Разрешенные IP-адреса">
							<Row wrap="wrap" gaps="8px*" sizes="217.2px* 32px">
								<IPAddresses
									value={valueEditor.get(
										"allowedIpAddresses",
									)}
									disabled={disabled}
									onChange={allowedIpAddressesOnChange}
								/>
							</Row>
						</FieldsContainer>
					</Column>
				</TabRoot>
			);
		},
		InternalController,
	),
);

declare namespace AccessTab {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value {
		allowedIpAddresses: string[];
	}

	interface PropsBase {
		value: Value;

		disabled: boolean;
		visible: boolean;
		currentIP: string;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default AccessTab;
