import React from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "uikit";
import NavigationLayout from "../NavigationLayout";
import StyledLink from "../StyledLink";
import StyledImage from "../StyledImage";

interface ILink {
	text: string | string[];
	Image: () => React.ReactElement;
	link: string;
}

const links: ILink[] = [
	{
		text: [`settings.interface.title`],
		Image: () => <Icon id="interface-settings" size={90} />,
		link: "/settings/interface",
	},
	{
		text: [`settings.map.title`],
		Image: () => <Icon id="map-settings" size={90} />,
		link: "/settings/map",
	},
	{
		text: [`settings.orders.title`],
		Image: () => <Icon id="order-settings" size={90} />,
		link: "/settings/orders",
	},
	{
		text: [`settings.orderExchange.title`],
		Image: () => <Icon id="order-exchange" size={90} />,
		link: "/settings/order-exchange",
	},
	{
		text: [`settings.executorApp.title`],
		Image: () => <Icon id="executor-app-settings" size={90} />,
		link: "/settings/executor-app",
	},
	{
		text: [`settings.clientApp.title`],
		Image: () => <Icon id="client-app-settings" size={90} />,
		link: "/settings/client-app",
	},
	{
		text: [`settings.messages.title`],
		Image: () => <Icon id="message-settings" size={90} />,
		link: "/settings/messages",
	},
	{
		text: [`settings.paymentSystems.title`],
		Image: () => <Icon id="payment-systems" size={90} />,
		link: "/settings/payment-systems",
	},
	{
		text: [`settings.voip.title`],
		Image: () => <Icon id="voip-settings" size={90} />,
		link: "/settings/voip",
	},
];

function Settings() {
	const { t } = useTranslation();

	return (
		<NavigationLayout>
			{links.map((item, i) => (
				<StyledLink key={`${i + 1}`} to={item.link}>
					<StyledImage>
						<item.Image />
					</StyledImage>

					{t(item.text)}
				</StyledLink>
			))}
		</NavigationLayout>
	);
}

export default Settings;
