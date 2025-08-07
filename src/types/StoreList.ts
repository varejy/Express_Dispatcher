interface StoreList<CacheItem> {
	cache: CacheItem[];
	offset: number;
	limit: number;
	total: number;
	deprecated: boolean;
}

export default StoreList;
