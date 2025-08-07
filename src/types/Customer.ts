interface Customer {
	id: number;
	isVerified: boolean;
	createdAt: string | null;
	updatedAt: string | null;
	deletedAt: string | null;

	ordersCount?: number;
}

export default Customer;
