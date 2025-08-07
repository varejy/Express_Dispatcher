/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-shadow */

import React, {
	Dispatch,
	RefAttributes,
	memo,
	useCallback,
	useMemo,
	useState,
} from "react";
import { Column, RadioButton, react, Row, DateAndTimePicker, DatePicker, TimeInput } from "uikit";
import { useTranslation } from "react-i18next";
import moment from "moment";
import Language from "../../../../../../../../../../../../../../services/Language";
import useObjectEditor from "../../../../../../../../../../../../../../hooks/useObjectEditor";
import InternalController from "./Controller";
import TabRoot from "../TabRoot";
import LabeledField from "../../../../../../../../../../../../../../components/LabeledField";
import { useTypedSelector } from "../../../../../../../../../../../../../../redux/store";
import ModalTable from "./components/ModalTable";
import DateAndTimeWithDisabled from "./components/DateAndTimeWithDisabled";

const symbolsCount = 13;
const smsCount = 1;

const MainTab = memo(
	react.withController<MainTab.PropsBase, MainTab.Controller>(
		({ controller, visible, language, onChange }) => {
			const globalLang = useTypedSelector((state) => state.language.current);
			const { t } = useTranslation();

			const [dateFrom, setDateFrom] = useState(moment().startOf("day").toDate());
			const [dateTo, setDateTo] = useState(moment().endOf("day").toDate());

			const [radioButtonValue, setRadioButtonValue] = useState(3);

			const changeRadioButton = (number: number) => {
				setRadioButtonValue(number);
			};

			return (
				<TabRoot hasPaddings visible={visible}>
					<Column
						sizes="auto!*3 1fr"
						gaps="19px 60px"
						maxedWidth
						maxedHeight
					>
						<Column gaps="16px*">
							<RadioButton.RadioButton selected={radioButtonValue === 1} onClick={() => changeRadioButton(1)} label="Текущая смена" />
							<RadioButton.RadioButton selected={radioButtonValue === 2} onClick={() => changeRadioButton(2)} label="Предыдущая смена" />
							<Row align="center" gaps="20px 15px 15px">
								<RadioButton.RadioButton selected={radioButtonValue === 3} onClick={() => changeRadioButton(3)} label="Период времени" />
								<DateAndTimeWithDisabled
									value={dateFrom}
									onChange={() => ""}
									disabled={radioButtonValue !== 3}
								/>
								<span>-</span>
								<DateAndTimeWithDisabled
									value={dateTo}
									onChange={() => ""}
									disabled={radioButtonValue !== 3}
								/>
								{/* <DateAndTimePicker
									value={dateTo}
									onChange={setDateTo}
									locale={{
										moment: globalLang,
										submitButton: t(`ok`) ?? undefined,
										cancelButton: t(`cancel`) ?? undefined,
										todayButton: t(`today`) ?? undefined,
									}}
								/> */}
							</Row>
						</Column>
						<ModalTable />
						<br />
					</Column>
				</TabRoot>
			);
		},
		InternalController,
	),
);

declare namespace MainTab {
	type Ref = InternalController | null;

	type Controller = InternalController;

	interface Value {
		notes: string;
	}

	interface PropsBase {
		visible: boolean;
		language: Language;

		onChange: Dispatch<Value>;
	}

	type Props = PropsBase & RefAttributes<Ref>;
}

export default MainTab;
