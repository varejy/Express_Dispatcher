import React, { useEffect, useMemo } from "react";
import { Route, Switch } from "react-router-dom";
import { Float, Icon } from "uikit";
import moment from "moment";
import "moment/locale/ru";
import "moment/locale/uk";
import "moment/locale/az";
import { LocalizationProvider, enUS, ruRU, ukUA } from "@mui/x-date-pickers";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import MainPage from "./pages/MainPage";
import MapTestPage from "./pages/MapTestPage";
import Settings from "./pages/Settings";
import OrderSettingPage from "./pages/Settings/pages/Map";
import PreferencesPages from "./pages/PreferencesPages";
import useKeyBindInit from "./hooks/useKeyBindInit";
import MainPageOrder from "./pages/MainPage/pages/Orders";
import { useTypedDispatch, useTypedSelector } from "./redux/store";
import LoginPage from "./pages/LoginPage";
import RequireAuth from "./middlewares/RequireAuth";
import Session from "./redux/services/Session";
import RequireNotAuth from "./middlewares/RequireNotAuth";
import Layout from "./middlewares/Layout";
import MainLayout from "./components/MainLayout";
import AuthLayout from "./components/AuthLayout";
import "./assets/icons";
import InterfaceSettings from "./pages/Settings/pages/Interface";
import OrdersSettings from "./pages/Settings/pages/Orders";
import ExecutorAppSettings from "./pages/Settings/pages/ExecutorApp";
import useSettingsInit from "./hooks/useSettingsInit";
import ClientAppSettings from "./pages/Settings/pages/ClientApp";
import MessageSettings from "./pages/Settings/pages/Message";
import PaymentSystemSettings from "./pages/Settings/pages/PaymentSystem";
import VoipSettings from "./pages/Settings/pages/Voip";
import Clients from "./pages/MainPage/pages/Customers";
import Blacklist from "./pages/MainPage/pages/Blacklist";
import ThirdPartyModules from "./pages/MainPage/pages/ThirdPartyModules";
import Finances from "./pages/MainPage/pages/Finances";
import Tariffs from "./pages/MainPage/pages/Tariffs";
import Accounting from "./pages/MainPage/pages/Accounting";
import Accounts from "./pages/MainPage/pages/Accounts";
import Archives from "./pages/MainPage/pages/Archives";
import OrderExchange from "./pages/MainPage/pages/OrderExchange";
import Reports from "./pages/MainPage/pages/Reports";
import Charts from "./pages/MainPage/pages/Reports/pages/Charts";
import currentIP from "./redux/reducers/currentIP";
import getCurrentIP from "./utils/getCurrentIP";
import { Language } from "./assets/languages/langs";

function getMUILocale(language: Language) {
	switch (language) {
		// eslint-disable-next-line default-case-last
		default:
		case "en":
			return enUS;

		case "ru":
			return ruRU;

		case "uk":
			return ukUA;
	}
}

function App() {
	const dispatch = useTypedDispatch();
	const token = useTypedSelector((state) => state.session.token);
	const language = useTypedSelector((state) => state.language.current);
	const connected = useTypedSelector((state) => state.prpc.connected);

	useEffect(() => {
		dispatch(Session.create(token?.value));
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [token]);

	useEffect(() => {
		(async () => {
			if (connected)
				dispatch(currentIP.actions.setValue(await getCurrentIP()));
		})();
	}, [dispatch, connected]);

	useSettingsInit();
	useKeyBindInit();

	useEffect(() => {
		moment.locale(language);
	}, [language]);

	const localeText = useMemo(() => {
		const locale = getMUILocale(language);
		return locale.components.MuiLocalizationProvider.defaultProps
			.localeText;
	}, [language]);

	return (
		<LocalizationProvider
			dateAdapter={AdapterMoment}
			localeText={localeText}
		>
			<Icon.Provider />
			<Float.Container id="root">
				<Float.Tracker id="root">
					<Switch>
						<Route
							exact
							path="/"
							component={RequireAuth(
								Layout(MainPage, MainLayout),
							)}
						/>
						<Route
							exact
							path="/login"
							component={RequireNotAuth(
								Layout(LoginPage, AuthLayout),
							)}
						/>
						<Route
							exact
							path="/test"
							component={RequireAuth(
								Layout(MapTestPage, MainLayout),
							)}
						/>

						<Route
							exact
							path="/orders"
							component={RequireAuth(
								Layout(MainPageOrder, MainLayout),
							)}
						/>
						<Route
							exact
							path="/accounting"
							component={RequireAuth(
								Layout(Accounting, MainLayout),
							)}
						/>
						<Route
							exact
							path="/accounts"
							component={RequireAuth(
								Layout(Accounts, MainLayout),
							)}
						/>
						<Route
							exact
							path="/archives"
							component={RequireAuth(
								Layout(Archives, MainLayout),
							)}
						/>
						<Route
							exact
							path="/reports"
							component={RequireAuth(Layout(Reports, MainLayout))}
						/>
						<Route
							exact
							path="/reports/charts"
							component={RequireAuth(Layout(Charts, MainLayout))}
						/>
						<Route
							exact
							path="/customers"
							component={RequireAuth(Layout(Clients, MainLayout))}
						/>
						<Route
							exact
							path="/blacklist"
							component={RequireAuth(
								Layout(Blacklist, MainLayout),
							)}
						/>
						<Route
							exact
							path="/third-party-modules"
							component={RequireAuth(
								Layout(ThirdPartyModules, MainLayout),
							)}
						/>
						<Route
							exact
							path="/finances"
							component={RequireAuth(
								Layout(Finances, MainLayout),
							)}
						/>
						<Route
							exact
							path="/tariffs"
							component={RequireAuth(Layout(Tariffs, MainLayout))}
						/>
						<Route
							path="/preferences/:pageName?"
							component={RequireAuth(
								Layout(PreferencesPages, MainLayout),
							)}
						/>
						<Route
							exact
							path="/settings"
							component={RequireAuth(
								Layout(Settings, MainLayout),
							)}
						/>

						<Route
							exact
							path="/settings/map"
							component={RequireAuth(
								Layout(OrderSettingPage, MainLayout),
							)}
						/>
						<Route
							exact
							path="/settings/interface"
							component={RequireAuth(
								Layout(InterfaceSettings, MainLayout),
							)}
						/>
						<Route
							exact
							path="/settings/orders"
							component={RequireAuth(
								Layout(OrdersSettings, MainLayout),
							)}
						/>
						<Route
							exact
							path="/settings/order-exchange"
							component={RequireAuth(
								Layout(OrderExchange, MainLayout),
							)}
						/>
						<Route
							exact
							path="/settings/executor-app"
							component={RequireAuth(
								Layout(ExecutorAppSettings, MainLayout),
							)}
						/>
						<Route
							exact
							path="/settings/client-app"
							component={RequireAuth(
								Layout(ClientAppSettings, MainLayout),
							)}
						/>
						<Route
							exact
							path="/settings/messages"
							component={RequireAuth(
								Layout(MessageSettings, MainLayout),
							)}
						/>
						<Route
							exact
							path="/settings/payment-systems"
							component={RequireAuth(
								Layout(PaymentSystemSettings, MainLayout),
							)}
						/>
						<Route
							exact
							path="/settings/voip"
							component={RequireAuth(
								Layout(VoipSettings, MainLayout),
							)}
						/>
					</Switch>
				</Float.Tracker>
			</Float.Container>
		</LocalizationProvider>
	);
}

export default App;

// const Alert = React.forwardRef((props, ref) => (
//   <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />
// ));
// const [alertStatus, setAlertStatus] = useState(false);
// const { authenticated } = useSelector(
//   (rootReducer) => rootReducer.sessionReducer
// );
// const [activeLoginPage, setStatusLoginPage] = useState(
//   authenticated === false && localStorage.getItem("account.token") === null
// );
// const dispatch = useDispatch();
// setHistory(useHistory());
// setSnackbar(useSnackbar());
// useEffect(() => {
//   // eslint-disable-next-line no-unused-expressions
//   localStorage.getItem("account.token") !== null &&
//     dispatch(checkAuthenticate()).then((result) => {
//       if (result instanceof Error) {
//         localStorage.removeItem("account.token");
//         setStatusLoginPage(true);
//         return;
//       }

//       if (result.status === 200) {
//         setStatusLoginPage(false);
//       }
//     });
// });
// if (activeLoginPage) {
//   return <LoginPage />;
// }

// const numbers = ["+3456789076", "+48876543424", "+389876598756"];
// const [numbersList, setNumbers] = useState([]);

// const [messageIndex, setMessageIndex] = useState(0);
// useEffect(() => {
//   let timeout;
//   if (messageIndex < numbers.length) {
//     timeout = setInterval(() => {
//       setMessageIndex(messageIndex + 1);
//       setNumbers([
//         ...numbersList,
//         <CallNotification
//           key={messageIndex}
//           position={(messageIndex + 1) * 6}
//           number={numbers[messageIndex]}
//         />,
//       ]);
//     }, 1500);
//   }

//   return () => {
//     clearInterval(timeout);
//   };
// }, [messageIndex, numbers, numbersList]);

/*
useEffect(() => {
	dispatch(
		setCurrentLang(
			store.getState().account.accountReducer.data.data?.person?.language ||
			store.getState().initialReducer.defaultLanguage ||
			"uk_UA"
		)
	);
	i18next.changeLanguage(
		store.getState().account.accountReducer.data.data?.person?.language ||
		store.getState().initialReducer.defaultLanguage ||
		"uk_UA"
	);
	if (token && _.isEmpty(store.getState().initialReducer.langPackage)) {
		dispatch(getDefaultLanguage()).then(() => {
			i18n.init({
				// whitelist: store
				// 	.getState()
				// 	.initialReducer.languages.map((item) => item.value),
				debug: false,
				resources: store.getState().initialReducer.langPackage,
				preload: false,
				react: {
					useSuspense: false,
					// wait: true,
					// bindStore: false,
				},
				interpolation: {
					escapeValue: false,
				},
			});
		});
	}
}, [token]);
*/
