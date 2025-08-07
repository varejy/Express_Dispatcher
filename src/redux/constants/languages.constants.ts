const languagesConstants = ["setCurrentLang"] as const;

export default Object.seal(languagesConstants);
export type LanguagesConstant = keyof typeof languagesConstants;
