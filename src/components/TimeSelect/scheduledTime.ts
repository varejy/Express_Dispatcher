type OrderTime = "now" | "later";

export interface ScheduledTime {
	on: OrderTime;
	time: Date;
}
