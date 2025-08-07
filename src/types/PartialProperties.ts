type PartialProperties<Value, Properties extends keyof Value> = Omit<
	Value,
	Properties
> &
	Partial<Pick<Value, Properties>>;

export default PartialProperties;
