import { useTypedSelector } from "../redux/store";

function useLanguage() {
	return useTypedSelector((state) => state.settings.map.mapLanguage);
}

export default useLanguage;
