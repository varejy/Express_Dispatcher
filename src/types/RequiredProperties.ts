type RequiredProperties<Value, Properties extends keyof Value> = Omit<
	Value,
	Properties
> &
	Required<Pick<Value, Properties>>;

export default RequiredProperties;
